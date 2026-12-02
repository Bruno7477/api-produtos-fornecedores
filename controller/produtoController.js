import { Produto } from '../model/Produto.js';
import { Fornecedor } from '../model/Fornecedor.js';
import {
  criarProduto, listarProdutos, buscarProdutoPorId, atualizarProduto, excluirProduto,
  vincularFornecedor, removerVinculo,
} from '../repository/produtoRepository.js';
import { buscarFornecedorPorId } from '../repository/fornecedorRepository.js';

function tratarErro(res, e) {
  console.error(e);
  return res.status(500).json({ erro: 'Erro interno do servidor.' });
}

function montarProduto(r) {
  return {
    id_produto: r.id_produto,
    descricao: r.descricao,
    preco: r.preco,
    peso: r.peso,
    fornecedor: r.fk_id_fornecedor
      ? { id_fornecedor: r.fk_id_fornecedor, nome: r.fornecedor_nome, cnpj: r.fornecedor_cnpj }
      : null,
  };
}

export async function criar(req, res) {
  try {
    const produto = new Produto(req.body ?? {});
    const erros = produto.validar();
    if (erros.length) return res.status(400).json({ erros });
    const id = await criarProduto(produto);
    res.status(201).json(montarProduto(await buscarProdutoPorId(id)));
  } catch (e) { tratarErro(res, e); }
}

export async function listar(req, res) {
  try { res.status(200).json(await listarProdutos()); } catch (e) { tratarErro(res, e); }
}

export async function buscarPorId(req, res) {
  try {
    if (!Produto.validarId(req.params.id)) return res.status(400).json({ erro: 'ID inválido.' });
    const p = await buscarProdutoPorId(Number(req.params.id));
    if (!p) return res.status(404).json({ erro: 'Produto não encontrado.' });
    res.status(200).json(montarProduto(p));
  } catch (e) { tratarErro(res, e); }
}

export async function atualizar(req, res) {
  try {
    if (!Produto.validarId(req.params.id)) return res.status(400).json({ erro: 'ID inválido.' });
    const dados = req.body ?? {};
    const campos = ['descricao', 'preco', 'peso'].filter((c) => c in dados);
    if (campos.length === 0) return res.status(400).json({ erro: 'Envie descrição, preço ou peso para atualizar.' });
    const erros = Produto.validarParcial(dados);
    if (erros.length) return res.status(400).json({ erros });

    const id = Number(req.params.id);
    if (!(await buscarProdutoPorId(id))) return res.status(404).json({ erro: 'Produto não encontrado.' });

    const corpo = {};
    campos.forEach((c) => { corpo[c] = typeof dados[c] === 'string' ? dados[c].trim() : dados[c]; });
    await atualizarProduto(id, corpo);
    res.status(200).json(montarProduto(await buscarProdutoPorId(id)));
  } catch (e) { tratarErro(res, e); }
}

export async function excluir(req, res) {
  try {
    if (!Produto.validarId(req.params.id)) return res.status(400).json({ erro: 'ID inválido.' });
    const n = await excluirProduto(Number(req.params.id));
    if (!n) return res.status(404).json({ erro: 'Produto não encontrado.' });
    res.status(200).json({ mensagem: 'Produto excluído.' });
  } catch (e) { tratarErro(res, e); }
}

export async function vincular(req, res) {
  try {
    const { idProduto: id, idFornecedor } = req.params;
    if (!Produto.validarId(id) || !Fornecedor.validarId(idFornecedor))
      return res.status(400).json({ erro: 'ID inválido.' });
    if (!(await buscarProdutoPorId(Number(id)))) return res.status(404).json({ erro: 'Produto não encontrado.' });
    if (!(await buscarFornecedorPorId(Number(idFornecedor))))
      return res.status(404).json({ erro: 'Fornecedor não encontrado.' });
    await vincularFornecedor(Number(id), Number(idFornecedor));
    res.status(200).json(montarProduto(await buscarProdutoPorId(Number(id))));
  } catch (e) { tratarErro(res, e); }
}

export async function removerFornecedor(req, res) {
  try {
    if (!Produto.validarId(req.params.idProduto)) return res.status(400).json({ erro: 'ID inválido.' });
    const id = Number(req.params.idProduto);
    const p = await buscarProdutoPorId(id);
    if (!p) return res.status(404).json({ erro: 'Produto não encontrado.' });
    await removerVinculo(id);
    res.status(200).json(montarProduto(await buscarProdutoPorId(id)));
  } catch (e) { tratarErro(res, e); }
}

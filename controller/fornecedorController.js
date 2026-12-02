import { Fornecedor } from '../model/Fornecedor.js';
import {
  criarFornecedor, listarFornecedores, buscarFornecedorPorId, atualizarFornecedor, excluirFornecedor,
} from '../repository/fornecedorRepository.js';

function tratarErro(res, e) {
  if (e.code === 'ER_DUP_ENTRY') return res.status(400).json({ erro: 'CNPJ ou ID já cadastrado.' });
  console.error(e);
  return res.status(500).json({ erro: 'Erro interno do servidor.' });
}

export async function criar(req, res) {
  try {
    const fornecedor = new Fornecedor(req.body ?? {});
    const erros = fornecedor.validar();
    if (erros.length) return res.status(400).json({ erros });
    const id = await criarFornecedor(fornecedor);
    res.status(201).json(await buscarFornecedorPorId(id));
  } catch (e) { tratarErro(res, e); }
}

export async function listar(req, res) {
  try { res.status(200).json(await listarFornecedores()); } catch (e) { tratarErro(res, e); }
}

export async function buscarPorId(req, res) {
  try {
    if (!Fornecedor.validarId(req.params.id)) return res.status(400).json({ erro: 'ID inválido.' });
    const f = await buscarFornecedorPorId(Number(req.params.id));
    if (!f) return res.status(404).json({ erro: 'Fornecedor não encontrado.' });
    res.status(200).json(f);
  } catch (e) { tratarErro(res, e); }
}

export async function atualizar(req, res) {
  try {
    if (!Fornecedor.validarId(req.params.id)) return res.status(400).json({ erro: 'ID inválido.' });
    const dados = req.body ?? {};
    const campos = ['nome', 'cnpj', 'id_fornecedor'].filter((c) => c in dados);
    if (campos.length === 0) return res.status(400).json({ erro: 'Envie ao menos um campo para atualizar.' });
    const erros = Fornecedor.validarParcial(dados);
    if (erros.length) return res.status(400).json({ erros });

    const id = Number(req.params.id);
    if (!(await buscarFornecedorPorId(id))) return res.status(404).json({ erro: 'Fornecedor não encontrado.' });

    const corpo = {};
    campos.forEach((c) => { corpo[c] = typeof dados[c] === 'string' ? dados[c].trim() : dados[c]; });
    await atualizarFornecedor(id, corpo);
    res.status(200).json(await buscarFornecedorPorId(corpo.id_fornecedor ?? id));
  } catch (e) { tratarErro(res, e); }
}

export async function excluir(req, res) {
  try {
    if (!Fornecedor.validarId(req.params.id)) return res.status(400).json({ erro: 'ID inválido.' });
    const n = await excluirFornecedor(Number(req.params.id));
    if (!n) return res.status(404).json({ erro: 'Fornecedor não encontrado.' });
    res.status(200).json({ mensagem: 'Fornecedor excluído. Produtos relacionados foram mantidos sem fornecedor.' });
  } catch (e) { tratarErro(res, e); }
}

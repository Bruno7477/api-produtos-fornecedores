import { conexao } from '../database/conexao.js';

const COLUNAS_ATUALIZAVEIS = ['descricao', 'preco', 'peso'];

export async function criarProduto({ descricao, preco, peso }) {
  const [r] = await conexao.execute(
    'INSERT INTO produto (descricao, preco, peso, fk_id_fornecedor) VALUES (?, ?, ?, NULL)',
    [descricao, preco, peso]);
  return r.insertId;
}

export async function listarProdutos() {
  const [rows] = await conexao.execute(
    'SELECT id_produto, descricao, preco, peso, fk_id_fornecedor FROM produto');
  return rows;
}

export async function buscarProdutoPorId(id) {
  const [rows] = await conexao.execute(
    `SELECT p.id_produto, p.descricao, p.preco, p.peso, p.fk_id_fornecedor,
            f.nome AS fornecedor_nome, f.cnpj AS fornecedor_cnpj
       FROM produto p
       LEFT JOIN fornecedor f ON f.id_fornecedor = p.fk_id_fornecedor
      WHERE p.id_produto = ?`, [id]);
  return rows[0] || null;
}

export async function atualizarProduto(id, campos) {
  const chaves = Object.keys(campos).filter((c) => COLUNAS_ATUALIZAVEIS.includes(c));
  if (chaves.length === 0) return 0;
  const set = chaves.map((c) => `${c} = ?`).join(', ');
  const [r] = await conexao.execute(
    `UPDATE produto SET ${set} WHERE id_produto = ?`,
    [...chaves.map((c) => campos[c]), id]);
  return r.affectedRows;
}

export async function excluirProduto(id) {
  const [r] = await conexao.execute('DELETE FROM produto WHERE id_produto = ?', [id]);
  return r.affectedRows;
}

export async function vincularFornecedor(idProduto, idFornecedor) {
  const [r] = await conexao.execute(
    'UPDATE produto SET fk_id_fornecedor = ? WHERE id_produto = ?', [idFornecedor, idProduto]);
  return r.affectedRows;
}

export async function removerVinculo(idProduto) {
  const [r] = await conexao.execute(
    'UPDATE produto SET fk_id_fornecedor = NULL WHERE id_produto = ?', [idProduto]);
  return r.affectedRows;
}

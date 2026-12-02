import { conexao } from '../database/conexao.js';

const COLUNAS_ATUALIZAVEIS = ['nome', 'cnpj', 'id_fornecedor'];

export async function criarFornecedor({ nome, cnpj }) {
  const [r] = await conexao.execute('INSERT INTO fornecedor (nome, cnpj) VALUES (?, ?)', [nome, cnpj]);
  return r.insertId;
}

export async function listarFornecedores() {
  const [rows] = await conexao.execute('SELECT id_fornecedor, nome, cnpj FROM fornecedor');
  return rows;
}

export async function buscarFornecedorPorId(id) {
  const [rows] = await conexao.execute(
    'SELECT id_fornecedor, nome, cnpj FROM fornecedor WHERE id_fornecedor = ?', [id]);
  return rows[0] || null;
}

export async function atualizarFornecedor(id, campos) {
  const chaves = Object.keys(campos).filter((c) => COLUNAS_ATUALIZAVEIS.includes(c));
  if (chaves.length === 0) return 0;
  const set = chaves.map((c) => `${c} = ?`).join(', ');
  const [r] = await conexao.execute(
    `UPDATE fornecedor SET ${set} WHERE id_fornecedor = ?`,
    [...chaves.map((c) => campos[c]), id]);
  return r.affectedRows;
}

export async function excluirFornecedor(id) {
  const [r] = await conexao.execute('DELETE FROM fornecedor WHERE id_fornecedor = ?', [id]);
  return r.affectedRows;
}

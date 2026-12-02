export class Fornecedor {
  constructor({ nome, cnpj }) {
    this.nome = typeof nome === 'string' ? nome.trim() : nome;
    this.cnpj = typeof cnpj === 'string' ? cnpj.trim() : cnpj;
  }

  static validarId(id) {
    const n = Number(id);
    return Number.isInteger(n) && n > 0;
  }

  static validarNome(nome) {
    return typeof nome === 'string' && nome.trim().length >= 3;
  }

  static validarCnpj(cnpj) {
    return typeof cnpj === 'string' && cnpj.trim().length === 14;
  }

  // Cadastro: todos os campos obrigatórios
  validar() {
    const erros = [];
    if (!Fornecedor.validarNome(this.nome)) erros.push('O nome deve ter pelo menos 3 caracteres.');
    if (!Fornecedor.validarCnpj(this.cnpj)) erros.push('O CNPJ deve ter exatamente 14 caracteres.');
    return erros;
  }

  // PATCH: valida apenas o que foi enviado
  static validarParcial(dados) {
    const erros = [];
    if ('nome' in dados && !Fornecedor.validarNome(dados.nome)) erros.push('O nome deve ter pelo menos 3 caracteres.');
    if ('cnpj' in dados && !Fornecedor.validarCnpj(dados.cnpj)) erros.push('O CNPJ deve ter exatamente 14 caracteres.');
    if ('id_fornecedor' in dados && !Fornecedor.validarId(dados.id_fornecedor)) erros.push('O ID deve ser um número inteiro positivo.');
    return erros;
  }
}

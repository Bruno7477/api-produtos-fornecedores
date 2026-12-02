export class Produto {
  constructor({ descricao, preco, peso }) {
    this.descricao = typeof descricao === 'string' ? descricao.trim() : descricao;
    this.preco = preco;
    this.peso = peso;
  }

  static validarId(id) {
    const n = Number(id);
    return Number.isInteger(n) && n > 0;
  }

  static validarDescricao(d) {
    return typeof d === 'string' && d.trim().length >= 3;
  }

  static validarPositivo(v) {
    return v !== null && v !== '' && typeof v !== 'boolean' && Number.isFinite(Number(v)) && Number(v) > 0;
  }

  validar() {
    const erros = [];
    if (!Produto.validarDescricao(this.descricao)) erros.push('A descrição deve ter pelo menos 3 caracteres.');
    if (!Produto.validarPositivo(this.preco)) erros.push('O preço deve ser maior que zero.');
    if (!Produto.validarPositivo(this.peso)) erros.push('O peso deve ser maior que zero.');
    return erros;
  }

  static validarParcial(dados) {
    const erros = [];
    if ('descricao' in dados && !Produto.validarDescricao(dados.descricao)) erros.push('A descrição deve ter pelo menos 3 caracteres.');
    if ('preco' in dados && !Produto.validarPositivo(dados.preco)) erros.push('O preço deve ser maior que zero.');
    if ('peso' in dados && !Produto.validarPositivo(dados.peso)) erros.push('O peso deve ser maior que zero.');
    return erros;
  }
}

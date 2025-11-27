const sistemaEstoque = {
  estoque: [
    { codigoProduto: 101, descricaoProduto: "Caneta Azul", estoque: 150 },
    { codigoProduto: 102, descricaoProduto: "Caderno Universitário", estoque: 75 },
    { codigoProduto: 103, descricaoProduto: "Borracha Branca", estoque: 200 },
    { codigoProduto: 104, descricaoProduto: "Lápis Preto HB", estoque: 320 },
    { codigoProduto: 105, descricaoProduto: "Marcador de Texto Amarelo", estoque: 90 }
  ],
  movimentos: [],
  
  movimentar(produto, qtd, descricaoMov) {
    const registro = this.estoque.find(p => p.codigoProduto === produto);
    if (!registro) return "Produto não encontrado!";

    const id = this.movimentos.length + 1;

    registro.estoque += qtd;

    this.movimentos.push({
      id,
      produto,
      qtd,
      descricaoMov,
      estoqueFinal: registro.estoque
    });

    return `Movimentação registrada. Estoque final de ${registro.descricaoProduto}: ${registro.estoque}`;
  }
};

// Exemplo:
console.log(sistemaEstoque.movimentar(101, -10, "Venda de canetas"));
console.log(sistemaEstoque.movimentar(105, 50, "Reposição de estoque"));

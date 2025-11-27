function calcularJuros(valor, dataVencimento) {
  const hoje = new Date();
  const venc = new Date(dataVencimento);

  const diffTempo = hoje - venc;
  const diasAtraso = Math.floor(diffTempo / (1000 * 60 * 60 * 24));

  if (diasAtraso <= 0) {
    return `Pagamento em dia. Valor: R$ ${valor.toFixed(2)}`;
  }

  const juros = valor * 0.025 * diasAtraso;
  const total = valor + juros;

  return `
Dias em atraso: ${diasAtraso}
Juros: R$ ${juros.toFixed(2)}
Valor final: R$ ${total.toFixed(2)}
  `;
}

// Exemplo:
console.log(calcularJuros(1000, "2025-01-10"));

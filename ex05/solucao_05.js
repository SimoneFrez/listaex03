const orcamentoMensal = {
  alimentacao: { planejado: 500, gasto: 450 },
  transporte: { planejado: 200, gasto: 250 },
  lazer: { planejado: 300, gasto: 150 },
  saude: { planejado: 400, gasto: 400 }
};
let saldoGeral = 0;
for (let categoria in orcamentoMensal) {
  const { planejado, gasto } = orcamentoMensal[categoria];
  saldoGeral += planejado - gasto;
    if (gasto <= planejado) {
    console.log(`${categoria}: Dentro do orçamento (Planejado: R$ ${planejado}, Gasto: R$ ${gasto})`);
    }
    else {
    console.log(`${categoria}: Acima do orçamento (Planejado: R$ ${planejado}, Gasto: R$ ${gasto})`);
    }       

}
console.log(`Saldo geral do mês: R$ ${saldoGeral.toFixed(2)}`);



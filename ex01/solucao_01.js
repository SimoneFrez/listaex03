const produto = {
  nome: "Smartphone",
  preco: 1500,
  categoria: "Eletrônicos",
  quantidadeEmEstoque: 30
};

 
for (let propriedade in produto) {
  console.log(`${propriedade}: ${produto[propriedade]}`);
}

produto.desconto = 0.1;
const precoFinal = produto.preco * (1 - produto.desconto);
console.log(`Preço final com desconto: R$ ${precoFinal.toFixed(2)}`);




 
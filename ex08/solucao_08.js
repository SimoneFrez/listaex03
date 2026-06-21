const produtos = [
    { nome: "Camiseta", preco: 50, quantidade: 10 },    
    { nome: "Calça", preco: 100, quantidade: 5 },
    { nome: "Tênis", preco: 150, quantidade: 3 }
];
let valorTotalGeral = 0;
produtos.forEach(produto => {
    const valorTotal = produto.preco * produto.quantidade;
    console.log(`${produto.nome}: R$ ${valorTotal.toFixed(2)}`);
    valorTotalGeral += valorTotal;
}
);
console.log(`Valor total geral do estoque: R$ ${valorTotalGeral.toFixed(2)}`);  



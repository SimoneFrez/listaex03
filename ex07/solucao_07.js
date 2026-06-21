const alunos = [    
    { nome: "Alice", nota: 85 },
    { nome: "Bob", nota: 72 },
    { nome: "Charlie", nota: 60 },
    { nome: "Diana", nota: 45 },
    { nome: "Eve", nota: 90 },
    { nome: "Frank", nota: 55 }
];

console.log("Classificação dos Alunos:");
for (let aluno of alunos) {
    let classificacao;  
    if (aluno.nota >= 70) {
        classificacao = "Aprovado";
    } else if (aluno.nota >= 50) {
        classificacao = "Recuperação";
    } else {
        classificacao = "Reprovado";
    }
    console.log(`${aluno.nome}: ${classificacao} (Nota: ${aluno.nota})`);
}

console.log("\n---------------------------------");

let somaAprovados = 0;
let quantidadeAprovados = 0;
let somaReprovados = 0;
let quantidadeReprovados = 0;

alunos.forEach(aluno => {
    if (aluno.nota >= 70) {
        somaAprovados += aluno.nota;
        quantidadeAprovados++;
    } else if (aluno.nota < 50) { 
        somaReprovados += aluno.nota;
        quantidadeReprovados++;
    }
});

const mediaAprovados = quantidadeAprovados > 0 ? somaAprovados / quantidadeAprovados : 0;
const mediaReprovados = quantidadeReprovados > 0 ? somaReprovados / quantidadeReprovados : 0;

console.log(`Média dos aprovados: ${mediaAprovados.toFixed(2)}`);
console.log(`Média dos reprovados: ${mediaReprovados.toFixed(2)}`);
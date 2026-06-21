console.log("=== Lista de Contatos ===");
const contatos = [
    { nome: "Alice", telefone: "123-4567", email: "alice@example.com" },
    { nome: "Bob", telefone: "987-6543", email: "bob@example.com" },
    { nome: "Charlie", telefone: "555-1234", email: "charlie@example.com" }
];

contatos.forEach(contato => {
    console.log(`Nome: ${contato.nome}, Telefone: ${contato.telefone}, Email: ${contato.email}`);
});

const nomeBusca = "Alice";
let contatoEncontrado = false;

console.log("=== Resultado da Busca ===");
for (const contato of contatos) {
    if (contato.nome.toLocaleLowerCase() === nomeBusca.toLowerCase()) {
        console.log(`Contato encontrado: Nome: ${contato.nome}, Telefone: ${contato.telefone}, Email: ${contato.email}`);
        contatoEncontrado = true;
        break;
    }
}

if (!contatoEncontrado) {
    console.log("Contato não encontrado.");
}


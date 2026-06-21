class Pilha {
    constructor() {
        this.itens = [];
    }
    visitar(pagina) {
        this.itens.push(pagina);
    }
    voltar() {
        if (this.itens.length > 0) {
            return this.itens.pop();
        } else {
            return "Não há páginas para voltar.";
        }
    }
    paginaAtual() {
        if (this.itens.length > 0) {
            return this.itens[this.itens.length - 1];
        } else {
            return "Nenhuma página visitada.";
        }
    }
}

const historico = new Pilha();
historico.visitar("www.exemplo1.com");
console.log(`Página atual: ${historico.paginaAtual()}`);
historico.visitar("www.exemplo2.com");
console.log(`Página atual: ${historico.paginaAtual()}`);
historico.visitar("www.exemplo3.com");
console.log(`Página atual: ${historico.paginaAtual()}`);
historico.visitar("www.exemplo4.com");
console.log(`Página atual: ${historico.paginaAtual()}`);

console.log(`Voltando para: ${historico.voltar()}`);
console.log(`Página atual: ${historico.paginaAtual()}`);
console.log(`Voltando para: ${historico.voltar()}`);
console.log(`Página atual: ${historico.paginaAtual()}`);



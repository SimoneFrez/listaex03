class No {
    constructor(valor) {
        this.valor = valor;
        this.proximo = null;
    }
}

class ListaLigada {
    constructor() {
        this.cabeca = null;
    }
    adicionar(tarefa) {
        const novoNo = new No(tarefa);
        if (!this.cabeca) {
            this.cabeca = novoNo;
        }
        else {            let atual = this.cabeca;
            while (atual.proximo) {
                atual = atual.proximo;
            }
            atual.proximo = novoNo;
        }   }
    remover(tarefa) {
        if (!this.cabeca) return;   
        if (this.cabeca.valor === tarefa) {
            this.cabeca = this.cabeca.proximo;
            return;
        }
        let atual = this.cabeca;
        while (atual.proximo) {
            if (atual.proximo.valor === tarefa) {
                atual.proximo = atual.proximo.proximo;
                return;
            }
            atual = atual.proximo;
        }
    }
    exibir() {
        let atual = this.cabeca;
        const tarefas = [];
        while (atual) {
            tarefas.push(atual.valor);
            atual = atual.proximo;
        }
        console.log("Tarefas: " + tarefas.join(", "));
    }
}
const listaTarefas = new ListaLigada();
listaTarefas.adicionar("Tarefa 1");
listaTarefas.adicionar("Tarefa 2");
listaTarefas.adicionar("Tarefa 3");
listaTarefas.adicionar("Tarefa 4");

console.log("Lista de tarefas antes da remoção:");
listaTarefas.exibir();
listaTarefas.remover("Tarefa 2");
console.log("Lista de tarefas após a remoção:");
listaTarefas.exibir();


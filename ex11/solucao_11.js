class Fila {
    constructor() {
        this.itens = [];
    }
    chegarPaciente(nome) {
        this.itens.push(nome);
    }
    chamarProximo() {
        if (this.itens.length > 0) {
            return this.itens.shift();
        } else {            return "Não há pacientes na fila.";
        }
    }
    exibirFila() {
        if (this.itens.length > 0) {
            console.log("Fila de pacientes: " + this.itens.join(", "));
        } else {
            console.log("A fila está vazia.");
        }
    }
}
const filaClinica = new Fila();
filaClinica.chegarPaciente("Paciente 1");
filaClinica.exibirFila();   
filaClinica.chegarPaciente("Paciente 2");
filaClinica.exibirFila();   
filaClinica.chegarPaciente("Paciente 3");
filaClinica.exibirFila();
filaClinica.chegarPaciente("Paciente 4");
filaClinica.exibirFila();   
filaClinica.chegarPaciente("Paciente 5");
filaClinica.exibirFila();

console.log(`Atendendo: ${filaClinica.chamarProximo()}`);
filaClinica.exibirFila();   
console.log(`Atendendo: ${filaClinica.chamarProximo()}`);
filaClinica.exibirFila();   
console.log(`Atendendo: ${filaClinica.chamarProximo()}`);
filaClinica.exibirFila();


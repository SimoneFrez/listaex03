const prompt = require('prompt-sync')();

const inventario = {
  espada: 1,
  pocao: 5,
  escudo: 2
};
console.log("Inventário do jogador:");
for (let item in inventario) {
  console.log(`${item}: ${inventario[item]}`);
}

const itemParaUsar = prompt("Informe um item para usar (espada, pocao, escudo):").toLowerCase();

if (inventario[itemParaUsar] === undefined) {
  console.log(`O item "${itemParaUsar}" não existe no inventário.`);
} 

else if (inventario[itemParaUsar] > 0) {
  inventario[itemParaUsar]--;
  console.log(`Você usou um(a) ${itemParaUsar}. Restam: ${inventario[itemParaUsar]}`);
} 

else {
  console.log(`O item "${itemParaUsar}" está esgotado.`);
}



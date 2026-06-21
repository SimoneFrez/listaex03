const personagem1 = {
  nome: "Guerreiro",
  vida: 100,
  ataque: 20,
  defesa: 10
};

const personagem2 = {
  nome: "Mago",
  vida: 80,
  ataque: 30,
  defesa: 5
};


for (let propriedade in personagem1) {
  console.log(`${propriedade.toUpperCase()}: [P1] ${personagem1[propriedade]} vs [P2] ${personagem2[propriedade]}`);
}

const poderTotal1 = personagem1.vida + personagem1.ataque + personagem1.defesa;
const poderTotal2 = personagem2.vida + personagem2.ataque + personagem2.defesa;

if (poderTotal1 > poderTotal2) {
  console.log(`\n${personagem1.nome} tem maior poder total: ${poderTotal1}`);
}
else if (poderTotal2 > poderTotal1) {
  console.log(`\n${personagem2.nome} tem maior poder total: ${poderTotal2}`);
}
else {
  console.log(`\n${personagem1.nome} e ${personagem2.nome} têm o mesmo poder total: ${poderTotal1}`);
}




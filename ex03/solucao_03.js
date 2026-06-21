const funcionario = {
  nome: "João Silva",
  cargo: "Desenvolvedor",
  salario: 5000,
  anosExperiencia: 4
};

for (let propriedade in funcionario) {
  console.log(`${propriedade}: ${funcionario[propriedade]}`);
}
let bonus;
if (funcionario.anosExperiencia <= 2) {
  bonus = funcionario.salario * 0.05;
}
else if (funcionario.anosExperiencia > 2 && funcionario.anosExperiencia <= 5) {
  bonus = funcionario.salario * 0.1;
}
else {
  bonus = funcionario.salario * 0.15;
}
console.log(`Bônus anual: R$ ${bonus.toFixed(2)}`);



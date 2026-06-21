const musicas = [
  { titulo: "Bohemian Rhapsody", artista: "Queen", duracao: 354 },
  { titulo: "Imagine", artista: "John Lennon", duracao: 183 },
  { titulo: "Smells Like Teen Spirit", artista: "Nirvana", duracao: 301 }
];  
for (let musica of musicas) {
    const minutos = Math.floor(musica.duracao / 60);    
    const segundos = musica.duracao % 60;
    console.log(`${musica.artista} — ${musica.titulo} (${minutos}:${segundos.toString().padStart(2, '0')})`);
}
let duracaoTotal = 0;
musicas.forEach(musica => {
    duracaoTotal += musica.duracao;
});
const minutosTotal = Math.floor(duracaoTotal / 60);
const segundosTotal = duracaoTotal % 60;

const minutosFormatados = minutosTotal.toString().padStart(2, '0');
const segundosFormatados = segundosTotal.toString().padStart(2, '0');

console.log(`Duração total: ${minutosFormatados}:${segundosFormatados}`);
// adiciona o pacote ao arquivo
const prompt = require("prompt-sync")({sigint: true});
// lê os dados de entrada
const Produto = prompt("Produto: ");
const num = Number(prompt("N° de Etiquetas: "));
// cria um laço de repetiçao até num/2 (pois imprime 2 etiquetas por linha)
for (let i = 1; i <= num / 2; i++) {
    console.log(`${Produto.padEnd(30)} ${Produto.padEnd(30)}`);
}
// se quantidade solicitada de etiquetas for impar...
if (num % 2 == 1) {
    // imprimi mais um etiqueta
    console.log(`${Produto}`);
}
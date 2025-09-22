// adicona o pacote para entrada de dados
const prompt = require("prompt-sync")({ sigint: true });
// lê os dados de entrada
const ano = Number(prompt("Ano: "));
console.log("-----------------------------------------------------");
do {
    if (ano == 0) {
        // sai da repetição
        break
    } else if (ano == 1942 || ano == 1946) {
        console.log(`Não ouve Copa do Mundo em ${ano} (Segunda Guerra Mundial)`);
        break
    } else if (ano >= 1930 && ano % 4 == 2) {
        console.log(`Sim! ${ano} é ano de Copa do Mundo!`);
        break
    } else {
        console.log(`Não... ${ano} não é ano de Copa do Mundo.`);
        break
    }
} while (true);
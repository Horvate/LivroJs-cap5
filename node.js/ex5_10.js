// adiciona o pacote para entrada de dados
const prompt = require("prompt-sync")({sigint: true});
// lê o valor do carnet ...
const valor = Number(prompt("Valor da Conta R$: "));
// e número de parcelas
const num = Number(prompt("N° de Parcelas: "));
// calcula valor sem decimais
const valorParcela = Math.floor(valor / num);
// calcula parcela final
const valorFinal = valorParcela + (valor % num);
// enquanto i < num
for (let i = 1; i < num; i++) {
    console.log(`${i}ª Parcela R$: ${valorParcela.toFixed(2)}`);
}
// última parcela
console.log(`${num}ª Parcela R$: ${valorFinal.toFixed(2)}`);



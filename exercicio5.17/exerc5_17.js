// obtém elementos da página
const frm = document.querySelector("form");
const resp1 = document.querySelector("#outResp1");
const resp2 = document.querySelector("#outResp2");
// cria "ouvinte" de evento, acionado quando botão submit for clicado
frm.addEventListener("submit", (e) => {
    // evita o envio do form
    e.preventDefault();
    // obtém dados informado
    const num = Number(frm.inNumero.value);
    let divisores = [];
    let soma = 0;
    let resposta = "";
    // percorre possíveis divisores
   for (let i = 1; i < num; i++) {
    if (num % i === 0) {
        // guarda divisor
        divisores.push(i);
        // acumula soma
        soma += i;
    } 
   }
    // verifica se é perfeito
   if (soma === num) {
    resposta += `${num} É um Número Perfeito!`
   } else {
    resposta += `${num} Não é um Número Perfeito.`
   }
    // exibe os divisores
    resp1.innerHTML = `Divisores do ${num}: ${divisores.join(", ")} (Soma: ${num})`;
    resp2.innerHTML = resposta;
});
// obtém elementos da página
const frm = document.querySelector("form");
const resp = document.querySelector("h3");
// cria "ouvinte" de evento, acionado quando botão submit for clicado
frm.addEventListener("submit", (e) => {
    // evita o envio do form
    e.preventDefault();
    // obtém número informado
    const numero = Number(frm.inNumero.value);
    // string para montar a resposta
    let resposta = `Entre ${numero} e 1: `
    // cria um for decrescente
    for (let i = numero; i > 0; i--) {
        // condição que acrescenta "ponto" depois do último número
        if (i == 1) {
            resposta = `${resposta}${i}.`
        } else {
            // resposta acumula números (e virgulas)
            resposta = `${resposta}${i}, `
        }
    }
    // exibe a resposta
    resp.innerText = resposta;

});
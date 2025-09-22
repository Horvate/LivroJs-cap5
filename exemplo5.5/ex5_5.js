// obtém elementos da página
const frm = document.querySelector("form");
const resp1 = document.querySelector("#outResp1");
const resp2 = document.querySelector("#outResp2");
// string com a resposta a ser exibida
let resposta = "";
// inicializa contador...
let numContas = 0;
// e acumulador (variáveis globais)
let valTotal = 0;
// cria "ouvinte" de evento, acionado quando botão submit for clicado
frm.addEventListener("submit", (e) => {
    // evita envio do form
    e.preventDefault();
    // obtém dados da conta
    const descricao = frm.inDescricao.value;
    const valor = Number(frm.inValor.value);
    // adiciona valores ao contador e acumulador
    numContas++
    // ou: valTotal += valor
    valTotal = valTotal + valor;
    // monta a resposta a ser exibida
    resposta = `${resposta}${descricao} - R$: ${valor.toFixed(2)}\n`;
    resp1.innerHTML = `${resposta} ---------------------------------`;
    resp2.innerHTML = `${numContas} Conta(s) - Total R$: ${valTotal.toFixed(2)}`;
    // limpa campos do form
    frm.inDescricao.value = "";
    frm.inValor.value = "";
    // posiciona no campo inDescrição do form
});
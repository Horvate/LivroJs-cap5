// obtém elementos da página
const frm = document.querySelector("form");
const resp = document.querySelector("pre");
// "escuta" evento submit do form
frm.addEventListener("submit", (e) => {
    // evita o envio do form
    e.preventDefault();
    // obtém número informado
    const numero = Number(frm.inNumero.value);
    // variável do tipo string, para concatenar a resposta 
    let resposta = "";
    // cria um laço de repetição (i começa em 1, e é incrementado até 10)
    for (let i = 1; i<= 10; i++) {
        // a variável reposta vai acumulando os novos conteúdos (nos 2 formatos)
        resposta = resposta + numero + " x " + i + " = " + (numero * i) + "\n";
        // resposta = `${resposta}${numero} x ${i} = ${numero * i}\n` 
    }
    // o conteúdo da tag pre é alterado para exibir a tabuada do número
    resp.innerText = resposta;
});
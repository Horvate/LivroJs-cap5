// obtém elementos da página
const frm = document.querySelector("form");
const resp = document.querySelector("pre");
// cria "ouvinte" de evento, acionado quando botão submit for clicado
frm.addEventListener("submit", (e) => {
    // evita o envio do form
    e.preventDefault();
    // obtém dados informados pelo usuário
    const numChinchilas = Number(frm.inNumChinchilas.value);
    const numAnos = Number(frm.inNumAnos.value);
    // inicializa os contadores
    let resposta = "";
    let somaChinchilas = numChinchilas;  
    // cria e inicializa o loop 
    for (let i = 1; i <= numAnos; i++) {
        // monta a resposta a ser exibida
         resposta += `${i}º Ano: ${somaChinchilas} Chinchilas\n`;
         // triplica a cada ano
         somaChinchilas *= 3;
    }
    // exibe a resposta
    resp.innerHTML = resposta;
});
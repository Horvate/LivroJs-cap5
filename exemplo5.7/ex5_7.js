// obtém elementos da página
const frm = document.querySelector("form");
const resp = document.querySelector("h3");
// cria "ouvinte" de evento, acionado quando botão submit for clicado
frm.addEventListener("submit", (e) => {
    // evita o envio do form
    e.preventDefault();
    // obtém dados informado
    const num = Number(frm.inNumero.value);
    // vaeiável que irá concatenar as estrelas/laços
    let estrelas = "";
    // estrutura de repetição de 1 ate num
    for (let i = 1; i <= num; i++) {
      if (i % 2 == 1) {
        // na posição impar do i: *
        estrelas = `${estrelas}*`;
      } else {
        // na posição par
        estrelas = `${estrelas}-`;
      }
    }
    // exibe as estrelas
    resp.innerHTML = estrelas;
});
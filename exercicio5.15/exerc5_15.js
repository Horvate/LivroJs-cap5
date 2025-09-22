// obtém elementos da página
const frm = document.querySelector("form");
const resp = document.querySelector("h3");
// cria "ouvinte" de evento, acionado quando botão submit for clicado
frm.addEventListener("submit", (e) => {
    // evita o envio do form
    e.preventDefault();
    // obtém dados informados pele usuário
    const fruta = frm.inFruta.value;
    const num = Number(frm.inNumero.value);
    // declara e inicializa o contador
    let numFruta = "";
    // cria e inicializa o loop
    for (let i = 1; i <= num; i++) {
        // declara fruta no contador
        numFruta += fruta
        // enquanto i for menor que num acrescenta " * "
        if (i < num) {
            numFruta += " * "
        }
    }
    // exibi a resposta para o usuário
    resp.innerHTML = numFruta;
});
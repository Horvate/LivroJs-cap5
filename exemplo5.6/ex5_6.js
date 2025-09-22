// obtém elementos da página
const frm = document.querySelector("form");
const resp = document.querySelector("h3");
// cria "ouvinte" de evento, acionado quando botão submit for clicado
frm.addEventListener("submit", (e) => {
    // evita o envio do form
    e.preventDefault();
    // obtém número informado 
    const num = Number(frm.inNumero.value);
    // declara e inicializa contador
    let numDivisores = 0;
    // percorre todos os possíveis divisores de num
    for (let i = 0; i <= num; i++) {
        // verifica se i (1, 2, 3...) é divisor do num
        if(num % i == 0) {
            // se é, incrementa contado
            numDivisores++
        }
    }
    // se possui apenas 2 divisores, é primo
    if (numDivisores == 2) {
        resp.innerHTML = `${num} É primo`;
    } else {
        resp.innerHTML = `${num} Não é primo`
    }
});
function insert(numero) {
    // Pegamos o elemento de input
    var campo = document.getElementById('resultado');

    // Se o valor atual for "0", nós substituímos pelo número clicado.
    // Caso contrário, adicionamos o novo número ao lado do que já existe.
    if (campo.value === "0") {
        campo.value = numero;
    } else {
        campo.value = campo.value + numero;
    }
}


function clean() {
    document.getElementById('resultado').value = "0";
}

function back() {
    var resultado = document.getElementById('resultado').value;
    document.getElementById('resultado').value = resultado.substring(0, resultado.length - 1);
    if (document.getElementById('resultado').value === "") {
        document.getElementById('resultado').value = "0";
    }
}

function calcular() {
    var campo = document.getElementById('resultado');
    var conteudo = campo.value;

    if (conteudo) {
        // Troca o 'X' visual pelo '*' matemático antes de calcular
        var expressao = conteudo.replace(/X/g, '*');
        
        try {
            campo.value = eval(expressao);
        } catch (e) {
            campo.value = "Erro"; // Caso a conta esteja incompleta
        }
    }
}
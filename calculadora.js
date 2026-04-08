const display = document.querySelector('#display');
const buttons = document.querySelectorAll('.calc-keys  button')

let valorAtual = '0';
let valorAnterior = null;
let operador = null;
let comecaDoZero = false;

function atualizarDisplay() {
    if (display) {
        display.innerText = valorAtual;
    }
}

function limparDisplay() {
    valorAtual = '0';
    valorAnterior = null;
    operador = null;
    comecaDoZero = false;
    atualizarDisplay();
}
function apagarDigito() {
    if (comecaDoZero) return;
    if (valorAtual.length <= 1){
        valorAtual = "0";
    }else{
        valorAtual = valorAtual.slice(0, -1)
    }
    atualizarDisplay();
}


function adicionarDigito(digito) {
    if (digito === '.' && valorAtual.includes('.')) return;
    if (comecaDoZero) {
        valorAtual = digito;
    } else if (valorAtual === "0" && digito !== "."){
        valorAtual = digito === "." ? "0." : digito;
        comecaDoZero = false;
    } else{
        valorAtual += digito;
    }
    atualizarDisplay();
}

function calcular(a, b, op) {
    const num1 = parseFloat(a);
    const num2 = parseFloat(b);
    if (Number.isNaN(num1) || Number.isNaN(num2)) return null;
    switch (op) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return num1 * num2;
        case '/':
            return num1 / num2;
        default:
            return null;
    }
}

function definirOperdador(op) {
    const valorA = parseFloat(valorAtual);
    if (Number.isNaN(valorA)) return;
    if (valorAnterior !== null && operador !== null && !comecaDoZero) {
       const resultado = calcular(valorAnterior, valorA, operador)
        if (resultado === null) {
            valorAtual = "Erro";
            valorAnterior = null;
            operador = null;
            comecaDoZero = true;
            atualizarDisplay();
            return;
        }
        valorA = String(resultado);
        atualizarDisplay();
    }
    valorAnterior = valorA;
    operador = op;
    comecaDoZero = true;
}
function igual(){
    if(valorAnterior === null || operador === null) return;
    const resultado = calcular(valorAnterior, valorAtual, operador);
    if (resultado === null) {
        valorAtual = "Erro";
        valorAnterior = null;
        operador = null;
        comecaDoZero = true;
        atualizarDisplay();
        return;
    } else{
        valorAtual = String(resultado);
    }
    valorAnterior = null;
    operador = null;
    comecaDoZero = true;
    atualizarDisplay();
}

function aoClicar(event){
    const target = event.currentTarget;
    const digito = target.getAttribute('data-digit');
    const operador = target.getAttribute('data-op');
    const acao = target.getAttribute('data-action');
    console.log('teste' + digito + operador + acao);
    if(digito){
        adicionarDigito(digito);
        return;
    }
    if(operador){
        definirOperdador(operador);
        return;
    }
    if(acao === 'equals'){
        igual();
        return;
    }
    if(acao === 'back'){
        apagarDigito();
        return;
    }
    if(acao === 'clear'){
        limparDisplay();
        return;
    }
}

buttons.forEach(btn => btn.addEventListener('click', aoClicar));
atualizarDisplay();
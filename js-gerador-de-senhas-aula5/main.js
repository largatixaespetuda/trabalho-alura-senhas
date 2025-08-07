const numeroSenha = document.querySelector('.parametro-senha__texto');
let tamanhoSenha = 12;
numeroSenha.textContent = tamanhoSenha;

const botoes = document.querySelectorAll('.parametro-senha__botao');
const campoSenha = document.querySelector('#campo-senha');
const barraForca = document.querySelector('.forca');

botoes[0].onclick = diminuiTamanho;
botoes[1].onclick = aumentaTamanho;

function diminuiTamanho() {
    if (tamanhoSenha > 1) {
        tamanhoSenha--;
    }
    numeroSenha.textContent = tamanhoSenha;
    geraSenha();
}

function aumentaTamanho() {
    if (tamanhoSenha < 20) {
        tamanhoSenha++;
    }
    numeroSenha.textContent = tamanhoSenha;
    geraSenha();
}

const letrasMaiusculas = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const letrasMinusculas = 'abcdefghijklmnopqrstuvwxyz';
const numeros = '0123456789';
const simbolos = '!@#$%^&*()_-+=<>?';

const maiusculoCheckbox = document.querySelector('[name="maiusculo"]');
const minusculoCheckbox = document.querySelector('[name="minusculo"]');
const numeroCheckbox = document.querySelector('[name="numero"]');
const simboloCheckbox = document.querySelector('[name="simbolo"]');

geraSenha();

function geraSenha() {
    let senha = '';
    let caracteresPermitidos = '';

    if (maiusculoCheckbox.checked) caracteresPermitidos += letrasMaiusculas;
    if (minusculoCheckbox.checked) caracteresPermitidos += letrasMinusculas;
    if (numeroCheckbox.checked) caracteresPermitidos += numeros;
    if (simboloCheckbox.checked) caracteresPermitidos += simbolos;

    for (let i = 0; i < tamanhoSenha; i++) {
        let numeroAleatorio = Math.random() * caracteresPermitidos.length;
        numeroAleatorio = Math.floor(numeroAleatorio);
        senha += caracteresPermitidos[numeroAleatorio];
    }

    campoSenha.value = senha;
    ajustaForca(senha);
}

function ajustaForca(senha) {
    let forca = 0;

    if (senha.length >= 8) forca++;
    if (/[A-Z]/.test(senha)) forca++;
    if (/[0-9]/.test(senha)) forca++;
    if (/[^A-Za-z0-9]/.test(senha)) forca++;

    if (forca === 1) {
        barraForca.style.width = '25%';
        barraForca.style.backgroundColor = '#E71B32'; // Fraca
    } else if (forca === 2) {
        barraForca.style.width = '50%';
        barraForca.style.backgroundColor = '#FAF408'; // Média
    } else if (forca === 3) {
        barraForca.style.width = '75%';
        barraForca.style.backgroundColor = '#FF8C00'; // Boa
    } else if (forca === 4) {
        barraForca.style.width = '100%';
        barraForca.style.backgroundColor = '#00FF85'; // Forte
    } else {
        barraForca.style.width = '0';
    }
}

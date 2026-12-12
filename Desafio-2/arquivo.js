const formulario = document.querySelector('.formulario');
function cpfValido(cpf) {
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
        return false;
    }
    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += Number(cpf[i]) * (10 - i);
    }

    let primeiroDigito = (soma * 10) % 11;
    if (primeiroDigito === 10) primeiroDigito = 0;
    if (primeiroDigito !== Number(cpf[9])) {
        return false;
    }
    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(cpf[i]) * (11 - i);
    }
    let segundoDigito = (soma * 10) % 11;
    if (segundoDigito === 10) segundoDigito = 0;
    return segundoDigito === Number(cpf[10]);
}

formulario.addEventListener('submit', function(event) {
    event.preventDefault();

    // Validação do nome
const nome = document.querySelector('#nome');
const erroNome = document.querySelector('#erro-nome');

if (nome.value.trim() === '') {
    erroNome.textContent = 'Por favor, preencha seu nome completo.';
    nome.focus();
    return;
} else {
    erroNome.textContent = '';
}


   // Validação da data de nascimento
const nascimento = document.querySelector('#nascimento');
const erroNascimento = document.querySelector('#erro-nascimento');

const dataInformada = new Date(nascimento.value + 'T00:00:00');
const hoje = new Date();
hoje.setHours(0, 0, 0, 0);

if (nascimento.value === '' || dataInformada > hoje) {
    erroNascimento.textContent = 'Informe uma data de nascimento válida.';
    nascimento.focus();
    return;
} else {
    erroNascimento.textContent = '';
}



// Validação do CPF
const cpf = document.querySelector('#cpf');
const cpfNumeros = cpf.value.replace(/\D/g, '');
const erroCpf = document.querySelector('#erro-cpf');
if (!cpfValido(cpfNumeros)) {
    erroCpf.textContent = 'Digite um CPF válido.';
    cpf.focus();
    return;
} else {
    erroCpf.textContent = '';

}

// Validação do e-mail
const email = document.querySelector('#email');
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const erroEmail = document.querySelector('#erro-email');

if (!formatoEmail.test(email.value.trim())) {
    erroEmail.textContent = 'Digite um e-mail válido.';
    email.focus();
    return;
} else {
    erroEmail.textContent = '';
}

// Validação do telefone
const telefone = document.querySelector('#telefone');
const telefoneNumeros = telefone.value.replace(/\D/g, '');
const erroTelefone = document.querySelector('#erro-telefone');

if (telefoneNumeros.length !== 10 && telefoneNumeros.length !== 11) {
    erroTelefone.textContent = 'Digite um telefone com DDD e número válido.';
    telefone.focus();
    return;
} else {
    erroTelefone.textContent = '';
}

});
// Limpar erro do nome ao digitar
const campoNome = document.querySelector('#nome');
const mensagemNome = document.querySelector('#erro-nome');

campoNome.addEventListener('input', function() {
    if (campoNome.value.trim() !== '') {
        mensagemNome.textContent = '';
    }
});
// Limpar erro da data de nascimento ao alterar
const campoNascimento = document.querySelector('#nascimento');
const mensagemNascimento = document.querySelector('#erro-nascimento');

campoNascimento.addEventListener('input', function() {
    const dataInformada = new Date(campoNascimento.value + 'T00:00:00');
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    if (campoNascimento.value !== '' && dataInformada <= hoje) {
        mensagemNascimento.textContent = '';
    } else {
        mensagemNascimento.textContent = 'Informe uma data de nascimento válida.';
    }
});
// Limpar erro do CPF ao digitar
const campoCpf = document.querySelector('#cpf');
const mensagemCpf = document.querySelector('#erro-cpf');

campoCpf.addEventListener('input', function() {
    const cpfNumeros = campoCpf.value.replace(/\D/g, '');

    if (cpfValido(cpfNumeros)) {
        mensagemCpf.textContent = '';
    }
});

// Limpar erro do e-mail ao digitar
const campoEmail = document.querySelector('#email');
const mensagemEmail = document.querySelector('#erro-email');
const formatoEmailCampo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

campoEmail.addEventListener('input', function() {
    if (formatoEmailCampo.test(campoEmail.value.trim())) {
        mensagemEmail.textContent = '';
    }
});

// Limpar erro do telefone ao digitar
const campoTelefone = document.querySelector('#telefone');
const mensagemTelefone = document.querySelector('#erro-telefone');

campoTelefone.addEventListener('input', function() {
    const telefoneNumeros = campoTelefone.value.replace(/\D/g, '');

    if (telefoneNumeros.length === 10 || telefoneNumeros.length === 11) {
        mensagemTelefone.textContent = '';
    }
});

// ======================================
// ELEMENTOS DAS TELAS
// ======================================

const telaInicial = document.getElementById("start-screen");
const telaQuiz = document.getElementById("quiz-screen");
const telaPerguntas = document.getElementById("questions-screen");
const telaResultado = document.getElementById("result-screen");

// ======================================
// BOTÕES
// ======================================

const botaoComecar = document.getElementById("start-btn");
const botaoIniciarQuiz = document.getElementById("start-quiz-btn");
const botaoProxima = document.getElementById("next-btn");
const botaoReiniciar = document.getElementById("restart-btn");

// ======================================
// ELEMENTOS DO QUIZ
// ======================================

const contadorPerguntas = document.getElementById("question-counter");
const pontuacao = document.getElementById("score");
const cronometro = document.getElementById("timer");
const textoPergunta = document.getElementById("question-text");
const botoesRespostas = document.querySelectorAll(".answer-btn");
const feedback = document.getElementById("feedback");

// ======================================
// ELEMENTOS DO RESULTADO
// ======================================

const pontuacaoFinal = document.getElementById("final-score");
const totalAcertos = document.getElementById("final-correct");
const totalErros = document.getElementById("final-wrong");
const mensagemResultado = document.getElementById("result-message");

// ======================================
// BANCO DE PERGUNTAS
// ======================================

const perguntas = [

    {
        pergunta: "Em Vingadores: Ultimato, qual personagem utiliza as Joias do Infinito para reverter o estalo de Thanos?",
        respostas: [
            "Tony Stark",
            "Thor",
            "Bruce Banner",
            "Steve Rogers",
            "Clint Barton"
        ],
        correta: 2,
        explicacao: "Bruce Banner utiliza a Manopla do Infinito para trazer de volta as pessoas que desapareceram."
    },

    {
        pergunta: "Em Pantera Negra, qual planta concede os poderes ao protetor de Wakanda?",
        respostas: [
            "Erva-coração",
            "Erva de Wakanda",
            "Flor do Vibranium",
            "Erva Sagrada",
            "Flor do Pantera"
        ],
        correta: 0,
        explicacao: "A Erva-Coração concede habilidades especiais ao Pantera Negra."
    },

    {
        pergunta: "Em Thor: Ragnarok, em qual planeta Thor é obrigado a lutar como gladiador?",
        respostas: [
            "Xandar",
            "Knowhere",
            "Sakaar",
            "Vormir",
            "Contraxia"
        ],
        correta: 2,
        explicacao: "Sakaar é o planeta onde Thor acaba sendo capturado e forçado a participar de combates."
    },

    {
        pergunta: "Na série WandaVision, qual é o nome da cidade controlada por Wanda?",
        respostas: [
            "Salem",
            "Westview",
            "Eastview",
            "Nova Jersey",
            "Brooklyn"
        ],
        correta: 1,
        explicacao: "Westview é a cidade transformada por Wanda em seu mundo inspirado em sitcoms."
    },

    {
        pergunta: "Na primeira temporada de Loki, qual organização monitora as ramificações da Linha do Tempo Sagrada?",
        respostas: [
            "S.H.I.E.L.D.",
            "HYDRA",
            "A.I.M.",
            "TVA",
            "S.W.O.R.D."
        ],
        correta: 3,
        explicacao: "A TVA, Autoridade de Variância Temporal, monitora as linhas do tempo."
    },

    {
        pergunta: "Em Guardiões da Galáxia Vol. 2, quem é o pai biológico de Peter Quill?",
        respostas: [
            "Yondu",
            "Ego",
            "Thanos",
            "J'Son",
            "Taneleer Tivan"
        ],
        correta: 1,
        explicacao: "Ego, o Planeta Vivo, é o pai biológico de Peter Quill."
    },

    {
        pergunta: "Em Eternos, qual é o nome do Celestial que começa a emergir do interior da Terra?",
        respostas: [
            "Arishem",
            "Kronos",
            "Tiamut",
            "Eson",
            "Knowhere"
        ],
        correta: 2,
        explicacao: "Tiamut é o Celestial cuja emergência ameaça a existência da Terra."
    },

    {
        pergunta: "Em Doutor Estranho no Multiverso da Loucura, qual é o número da Terra onde vivem os Illuminati?",
        respostas: [
            "Terra-616",
            "Terra-199999",
            "Terra-838",
            "Terra-10005",
            "Terra-1610"
        ],
        correta: 2,
        explicacao: "Os Illuminati apresentados no filme pertencem à Terra-838."
    },

    {
        pergunta: "Na série Cavaleiro da Lua, qual divindade egípcia concede poderes a Marc Spector?",
        respostas: [
            "Anúbis",
            "Rá",
            "Osíris",
            "Khonshu",
            "Hórus"
        ],
        correta: 3,
        explicacao: "Khonshu é a divindade egípcia da Lua que escolhe Marc Spector como seu avatar."
    },

    {
        pergunta: "No final da segunda temporada de Loki, qual papel Loki assume para manter vivas as ramificações temporais?",
        respostas: [
            "Torna-se o novo guardião da TVA",
            "Destrói todas as linhas do tempo",
            "Assume o lugar de Aquele Que Permanece",
            "Reúne as ramificações e as sustenta na Árvore do Tempo",
            "Retorna à sua linha do tempo original"
        ],
        correta: 3,
        explicacao: "Loki assume a responsabilidade de sustentar as ramificações temporais, tornando-se o centro da Árvore do Tempo."
    }

];

// ======================================
// VARIÁVEIS DO JOGO
// ======================================

let perguntaAtual = 0;
let pontos = 0;
let acertos = 0;
let erros = 0;
let tempoRestante = 30;
let intervalo;
let perguntaRespondida = false;

// ======================================
// NAVEGAÇÃO ENTRE AS TELAS
// ======================================

botaoComecar.addEventListener("click", function () {
    telaInicial.hidden = true;
    telaQuiz.hidden = false;
});

botaoIniciarQuiz.addEventListener("click", function () {
    telaQuiz.hidden = true;
    telaPerguntas.hidden = false;

    iniciarPergunta();
});

// ======================================
// INICIAR UMA PERGUNTA
// ======================================

function iniciarPergunta() {

    clearInterval(intervalo);

    perguntaRespondida = false;
    tempoRestante = 30;

    const pergunta = perguntas[perguntaAtual];

    contadorPerguntas.textContent =
        `Pergunta ${perguntaAtual + 1} de ${perguntas.length}`;

    pontuacao.textContent = `Pontuação: ${pontos}`;

    cronometro.textContent = `Tempo: ${tempoRestante} segundos`;

    cronometro.classList.remove("tempo-alerta");

    textoPergunta.textContent = pergunta.pergunta;

    feedback.textContent = "";

    botaoProxima.hidden = true;

    botoesRespostas.forEach(function (botao, indice) {

        botao.textContent = pergunta.respostas[indice];

        botao.disabled = false;

        botao.classList.remove("correct-answer", "wrong-answer");

    });

    iniciarCronometro();
}

// ======================================
// CRONÔMETRO
// ======================================

function iniciarCronometro() {

    intervalo = setInterval(function () {

        tempoRestante--;

        cronometro.textContent =
            `Tempo: ${tempoRestante} segundos`;

        if (tempoRestante <= 10) {
            cronometro.classList.add("tempo-alerta");
        }

        if (tempoRestante <= 0) {

            clearInterval(intervalo);

            verificarResposta(null);

        }

    }, 1000);

}

// ======================================
// VERIFICAR RESPOSTA
// ======================================

function verificarResposta(indiceEscolhido) {

    if (perguntaRespondida) {
        return;
    }

    perguntaRespondida = true;

    clearInterval(intervalo);

    const pergunta = perguntas[perguntaAtual];

    const indiceCorreto = pergunta.correta;

    botoesRespostas.forEach(function (botao) {
        botao.disabled = true;
    });

    botoesRespostas[indiceCorreto].classList.add("correct-answer");

    if (indiceEscolhido === null) {

        erros++;

        feedback.textContent =
            `Tempo esgotado! A resposta correta era: ${pergunta.respostas[indiceCorreto]}. ${pergunta.explicacao}`;

    } else if (indiceEscolhido === indiceCorreto) {

        pontos += 10;
        acertos++;

        feedback.textContent =
            `Resposta correta! ${pergunta.explicacao}`;

    } else {

        erros++;

        botoesRespostas[indiceEscolhido].classList.add("wrong-answer");

        feedback.textContent =
            `Resposta incorreta! A resposta certa era: ${pergunta.respostas[indiceCorreto]}. ${pergunta.explicacao}`;

    }

    pontuacao.textContent = `Pontuação: ${pontos}`;

    botaoProxima.hidden = false;

}

// ======================================
// CLIQUE NAS ALTERNATIVAS
// ======================================

botoesRespostas.forEach(function (botao) {

    botao.addEventListener("click", function () {

        const indiceEscolhido = Number(botao.dataset.answer);

        verificarResposta(indiceEscolhido);

    });

});

// ======================================
// PRÓXIMA PERGUNTA
// ======================================

botaoProxima.addEventListener("click", function () {

    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {

        iniciarPergunta();

    } else {

        finalizarQuiz();

    }

});

// ======================================
// FINALIZAR QUIZ
// ======================================

function finalizarQuiz() {

    clearInterval(intervalo);

    telaPerguntas.hidden = true;
    telaResultado.hidden = false;

    pontuacaoFinal.textContent = `${pontos} / 100 pontos`;

    totalAcertos.textContent = `Acertos: ${acertos}`;

    totalErros.textContent = `Erros: ${erros}`;

    if (pontos === 100) {

        mensagemResultado.textContent =
            "Incrível! Você é um verdadeiro especialista no universo Marvel!";

    } else if (pontos >= 70) {

        mensagemResultado.textContent =
            "Excelente! Você conhece muito bem o universo Marvel!";

    } else if (pontos >= 40) {

        mensagemResultado.textContent =
            "Muito bem! Você conhece bastante, mas ainda pode descobrir mais!";

    } else {

        mensagemResultado.textContent =
            "Sua jornada Marvel está apenas começando! Continue explorando esse universo!";

    }

}

// ======================================
// JOGAR NOVAMENTE
// ======================================

botaoReiniciar.addEventListener("click", function () {

    clearInterval(intervalo);

    perguntaAtual = 0;
    pontos = 0;
    acertos = 0;
    erros = 0;
    tempoRestante = 30;
    perguntaRespondida = false;

    telaResultado.hidden = true;
    telaInicial.hidden = false;

    pontuacao.textContent = "Pontuação: 0";

    cronometro.classList.remove("tempo-alerta");

});

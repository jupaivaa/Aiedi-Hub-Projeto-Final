const quizzes = {

    anarquismo: {
        titulo: "Anarquismo",
        descricao: "Liberdade, autogestão e organização social.",

        perguntas: [
            {
                pergunta: "Qual ideia é central no pensamento anarquista?",
                opcoes: [
                    "Defesa de uma sociedade sem Estado e sem hierarquias impostas",
                    "Fortalecimento de uma monarquia",
                    "Aumento do poder dos governantes"
                ],
                correta: 0
            },
            {
                pergunta: "O que significa autogestão?",
                opcoes: [
                    "Uma pessoa decide tudo sozinha",
                    "As pessoas participam diretamente da organização coletiva",
                    "O governo controla todas as atividades"
                ],
                correta: 1
            },
            {
                pergunta: "Como o anarquismo compreende a autoridade imposta?",
                opcoes: [
                    "Como algo que deve ser sempre ampliado",
                    "Como a base obrigatória da sociedade",
                    "Como uma forma de poder que deve ser questionada"
                ],
                correta: 2
            },
            {
                pergunta: "Qual valor é frequentemente defendido por correntes anarquistas?",
                opcoes: [
                    "Solidariedade",
                    "Obediência absoluta",
                    "Privilégio hereditário"
                ],
                correta: 0
            },
            {
                pergunta: "Qual forma de organização combina com ideais anarquistas?",
                opcoes: [
                    "Decisões concentradas em um rei",
                    "Associações livres e cooperação",
                    "Governo autoritário"
                ],
                correta: 1
            }
        ]
    },

    comunismo: {
        titulo: "Comunismo",
        descricao: "Igualdade social, propriedade coletiva e sociedade sem classes.",

        perguntas: [
            {
                pergunta: "Qual é um dos objetivos teóricos do comunismo?",
                opcoes: [
                    "Manter grandes diferenças entre as classes",
                    "Construir uma sociedade sem classes sociais",
                    "Fortalecer os privilégios da nobreza"
                ],
                correta: 1
            },
            {
                pergunta: "Na teoria comunista, como seriam tratados os meios de produção?",
                opcoes: [
                    "Como propriedade coletiva",
                    "Como propriedade exclusiva de uma família real",
                    "Como bens sem qualquer uso social"
                ],
                correta: 0
            },
            {
                pergunta: "Qual grupo é central na análise de Karl Marx sobre o capitalismo?",
                opcoes: [
                    "A nobreza medieval",
                    "O clero feudal",
                    "A classe trabalhadora"
                ],
                correta: 2
            },
            {
                pergunta: "Quem foi Friedrich Engels?",
                opcoes: [
                    "Um pensador que colaborou com Karl Marx",
                    "Um rei da Idade Média",
                    "Um líder do absolutismo"
                ],
                correta: 0
            },
            {
                pergunta: "Qual obra foi escrita por Karl Marx e Friedrich Engels?",
                opcoes: [
                    "A República",
                    "O Manifesto Comunista",
                    "O Príncipe"
                ],
                correta: 1
            }
        ]
    },

    feudalismo: {
        titulo: "Feudalismo",
        descricao: "Sociedade medieval, feudos e relações de dependência.",

        perguntas: [
            {
                pergunta: "Em qual período histórico o feudalismo predominou na Europa Ocidental?",
                opcoes: [
                    "Idade Moderna",
                    "Idade Média",
                    "Idade Contemporânea"
                ],
                correta: 1
            },
            {
                pergunta: "Qual era a principal unidade de produção no sistema feudal?",
                opcoes: [
                    "A fábrica",
                    "A bolsa de valores",
                    "O feudo"
                ],
                correta: 2
            },
            {
                pergunta: "Como era chamada a relação de dependência dos trabalhadores em relação aos senhores feudais?",
                opcoes: [
                    "Servidão",
                    "Assalariamento industrial",
                    "Cidadania"
                ],
                correta: 0
            },
            {
                pergunta: "Quem realizava grande parte do trabalho agrícola nos feudos?",
                opcoes: [
                    "Os comerciantes",
                    "Os reis",
                    "Os servos"
                ],
                correta: 2
            },
            {
                pergunta: "Qual instituição tinha grande influência na Europa medieval?",
                opcoes: [
                    "Igreja Católica",
                    "Organização das Nações Unidas",
                    "União Europeia"
                ],
                correta: 0
            }
        ]
    },

    capitalismo: {
        titulo: "Capitalismo",
        descricao: "Propriedade privada, mercado, lucro e trabalho.",

        perguntas: [
            {
                pergunta: "Qual característica é fundamental no capitalismo?",
                opcoes: [
                    "Propriedade privada dos meios de produção",
                    "Fim de toda atividade comercial",
                    "Poder político exclusivo da nobreza"
                ],
                correta: 0
            },
            {
                pergunta: "Qual costuma ser um dos principais objetivos das empresas capitalistas?",
                opcoes: [
                    "Acabar com o comércio",
                    "Obter lucro",
                    "Substituir toda produção por trocas sem dinheiro"
                ],
                correta: 1
            },
            {
                pergunta: "Qual grupo social ganhou destaque com o desenvolvimento do capitalismo?",
                opcoes: [
                    "Servos",
                    "Senhores feudais",
                    "Burguesia"
                ],
                correta: 2
            },
            {
                pergunta: "Qual acontecimento impulsionou o desenvolvimento do capitalismo industrial?",
                opcoes: [
                    "Revolução Industrial",
                    "Queda do Império Romano do Ocidente",
                    "Revolução Neolítica"
                ],
                correta: 0
            },
            {
                pergunta: "Em uma economia de mercado, os preços são influenciados principalmente por:",
                opcoes: [
                    "Apenas decisões de famílias nobres",
                    "Oferta e demanda",
                    "Regras do sistema feudal"
                ],
                correta: 1
            }
        ]
    }

};


// ELEMENTOS DO HTML

const botoesTemas = document.querySelectorAll("[data-tema]");

const selecao = document.getElementById("selecao");
const areaQuiz = document.getElementById("area-quiz");

const tituloQuiz = document.getElementById("titulo-quiz");
const descricaoQuiz = document.getElementById("descricao-quiz");

const contador = document.getElementById("contador");
const porcentagem = document.getElementById("porcentagem");
const barra = document.getElementById("barra");

const formulario = document.getElementById("formulario-quiz");
const perguntaContainer = document.getElementById("pergunta-container");

const mensagem = document.getElementById("mensagem");

const resultado = document.getElementById("resultado");
const tituloResultado = document.getElementById("titulo-resultado");
const textoResultado = document.getElementById("texto-resultado");


// VARIÁVEIS DO QUIZ

let temaAtual = "";
let numeroPergunta = 0;
let pontuacao = 0;


// ABRIR UM QUIZ

function abrirQuiz(tema) {

    temaAtual = tema;

    numeroPergunta = 0;
    pontuacao = 0;

    const quiz = quizzes[temaAtual];

    tituloQuiz.textContent = quiz.titulo;
    descricaoQuiz.textContent = quiz.descricao;

    selecao.classList.add("escondido");

    areaQuiz.classList.remove("escondido");

    formulario.classList.remove("escondido");

    resultado.classList.add("escondido");

    mostrarPergunta();

    areaQuiz.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// MOSTRAR PERGUNTAS

function mostrarPergunta() {

    const quiz = quizzes[temaAtual];

    const perguntaAtual = quiz.perguntas[numeroPergunta];

    const total = quiz.perguntas.length;

    const progresso = ((numeroPergunta + 1) / total) * 100;

    contador.textContent =
        `Questão ${numeroPergunta + 1} de ${total}`;

    porcentagem.textContent =
        `${Math.round(progresso)}%`;

    barra.style.width = `${progresso}%`;

    mensagem.textContent = "";

    perguntaContainer.innerHTML = "";


    // TÍTULO DA PERGUNTA

    const tituloPergunta = document.createElement("h3");

    tituloPergunta.className = "pergunta";

    tituloPergunta.textContent = perguntaAtual.pergunta;

    perguntaContainer.appendChild(tituloPergunta);


    // ALTERNATIVAS

    const listaOpcoes = document.createElement("div");

    listaOpcoes.className = "opcoes";


    perguntaAtual.opcoes.forEach((opcao, indice) => {

        const label = document.createElement("label");

        label.className = "opcao";


        const radio = document.createElement("input");

        radio.type = "radio";

        radio.name = "resposta";

        radio.value = indice;

        radio.required = true;


        const texto = document.createElement("span");

        texto.textContent = opcao;


        label.appendChild(radio);

        label.appendChild(texto);

        listaOpcoes.appendChild(label);

    });


    perguntaContainer.appendChild(listaOpcoes);


    // ALTERAR TEXTO DO BOTÃO

    const botaoResponder = document.getElementById("responder");

    if (numeroPergunta === total - 1) {

        botaoResponder.textContent = "Finalizar quiz";

    } else {

        botaoResponder.textContent = "Confirmar resposta";

    }

}


// FINALIZAR QUIZ

function finalizarQuiz() {

    const total = quizzes[temaAtual].perguntas.length;

    const percentual = Math.round((pontuacao / total) * 100);


    formulario.classList.add("escondido");

    resultado.classList.remove("escondido");


    if (percentual >= 80) {

        tituloResultado.textContent = "Excelente resultado!";

    } else if (percentual >= 60) {

        tituloResultado.textContent = "Muito bem!";

    } else {

        tituloResultado.textContent = "Continue praticando!";

    }


    textoResultado.textContent =
        `Você acertou ${pontuacao} de ${total} questões (${percentual}%). ` +
        "Que tal revisar o conteúdo e tentar novamente?";


    contador.textContent = "Quiz concluído";

    porcentagem.textContent = "100%";

    barra.style.width = "100%";

}


// SELECIONAR O TEMA

botoesTemas.forEach((botao) => {

    botao.addEventListener("click", () => {

        abrirQuiz(botao.dataset.tema);

    });

});


// VERIFICAR RESPOSTA

formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();


    const respostaSelecionada =
        formulario.querySelector('input[name="resposta"]:checked');


    if (!respostaSelecionada) {

        mensagem.textContent =
            "Selecione uma alternativa antes de continuar.";

        return;

    }


    const quiz = quizzes[temaAtual];

    const perguntaAtual = quiz.perguntas[numeroPergunta];


    if (Number(respostaSelecionada.value) === perguntaAtual.correta) {

        pontuacao++;

    }


    numeroPergunta++;


    if (numeroPergunta < quiz.perguntas.length) {

        mostrarPergunta();

    } else {

        finalizarQuiz();

    }

});


// VOLTAR PARA A SELEÇÃO DE TEMAS

document.getElementById("voltar").addEventListener("click", () => {

    areaQuiz.classList.add("escondido");

    selecao.classList.remove("escondido");

    selecao.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// REFAZER O QUIZ

document.getElementById("refazer").addEventListener("click", () => {

    abrirQuiz(temaAtual);

});


// ESCOLHER OUTRO TEMA

document.getElementById("outro-tema").addEventListener("click", () => {

    areaQuiz.classList.add("escondido");

    selecao.classList.remove("escondido");

    selecao.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});
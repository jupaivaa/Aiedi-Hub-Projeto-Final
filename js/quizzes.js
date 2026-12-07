// BANCO DE QUESTÕES
const quizzes = {

    anarquismo: {
        titulo: "Quiz: Anarquismo",
        descricao: "Teste seus conhecimentos sobre o pensamento anarquista.",

        questoes: [
            {
                pergunta: "1. Em qual século surgiu o anarquismo como movimento político e social?",
                alternativas: [
                    "Século XV",
                    "Século XVIII",
                    "Século XIX",
                    "Século XXI"
                ],
                correta: 2
            },
            {
                pergunta: "2. Qual é uma das principais propostas do anarquismo?",
                alternativas: [
                    "Fortalecer governos autoritários",
                    "Defender a liberdade e a autonomia",
                    "Aumentar as divisões sociais",
                    "Concentrar o poder em uma única pessoa"
                ],
                correta: 1
            },
            {
                pergunta: "3. Qual pensador foi importante para o desenvolvimento do anarquismo?",
                alternativas: [
                    "Karl Marx",
                    "Adam Smith",
                    "Mikhail Bakunin",
                    "John Locke"
                ],
                correta: 2
            },
            {
                pergunta: "4. O que significa autogestão no pensamento anarquista?",
                alternativas: [
                    "Organização coletiva com participação dos indivíduos",
                    "Controle absoluto do Estado",
                    "Organização baseada em hierarquias rígidas",
                    "Concentração das decisões nas mãos de governantes"
                ],
                correta: 0
            },
            {
                pergunta: "5. Qual movimento foi influenciado pelas ideias anarquistas?",
                alternativas: [
                    "Movimentos operários e sindicatos",
                    "Monarquias absolutistas",
                    "Movimentos de defesa do poder autoritário",
                    "Sistemas de governo hereditários"
                ],
                correta: 0
            }
        ]
    },

    comunismo: {
        titulo: "Quiz: Comunismo",
        descricao: "Teste seus conhecimentos sobre o pensamento comunista.",

        questoes: [
            {
                pergunta: "1. Em qual período surgiu o comunismo como corrente de pensamento moderno?",
                alternativas: [
                    "Século XV",
                    "Século XVII",
                    "Século XIX",
                    "Século XXI"
                ],
                correta: 2
            },
            {
                pergunta: "2. Quais pensadores foram fundamentais para o desenvolvimento do comunismo?",
                alternativas: [
                    "Adam Smith e John Locke",
                    "Karl Marx e Friedrich Engels",
                    "Mikhail Bakunin e Proudhon",
                    "Platão e Aristóteles"
                ],
                correta: 1
            },
            {
                pergunta: "3. Qual obra foi publicada por Marx e Engels em 1848?",
                alternativas: [
                    "A Riqueza das Nações",
                    "O Contrato Social",
                    "O Manifesto Comunista",
                    "A República"
                ],
                correta: 2
            },
            {
                pergunta: "4. O que o comunismo defende em relação aos meios de produção?",
                alternativas: [
                    "A propriedade coletiva",
                    "A concentração nas mãos de poucos indivíduos",
                    "A propriedade exclusiva dos governantes",
                    "A ausência de qualquer organização econômica"
                ],
                correta: 0
            },
            {
                pergunta: "5. Qual é um dos principais objetivos do comunismo?",
                alternativas: [
                    "Ampliar as divisões entre classes sociais",
                    "Construir uma sociedade sem classes sociais",
                    "Fortalecer a exploração dos trabalhadores",
                    "Concentrar riquezas em uma pequena parcela da população"
                ],
                correta: 1
            }
        ]
    }

};


// ELEMENTOS DO HTML
const cards = document.querySelectorAll("[data-tema]");

const areaQuiz = document.getElementById("area-quiz");
const tituloQuiz = document.getElementById("titulo-quiz");
const descricaoQuiz = document.getElementById("descricao-quiz");

const formulario = document.getElementById("form-quiz");
const questoesContainer = document.getElementById("questoes");

const contador = document.getElementById("contador");
const barraPreenchida = document.getElementById("barra-preenchida");

const resultado = document.getElementById("resultado");
const pontuacao = document.getElementById("pontuacao");
const mensagem = document.getElementById("mensagem");

const voltar = document.getElementById("voltar");
const refazer = document.getElementById("refazer");
const novoQuiz = document.getElementById("novo-quiz");

let temaAtual = null;


// ABRIR UM QUIZ
function abrirQuiz(tema) {

    if (!quizzes[tema]) return;

    temaAtual = tema;

    const quiz = quizzes[tema];

    tituloQuiz.textContent = quiz.titulo;
    descricaoQuiz.textContent = quiz.descricao;

    // LIMPAR QUESTÕES ANTERIORES
    formulario.reset();
    questoesContainer.innerHTML = "";

    resultado.hidden = true;
    formulario.hidden = false;

    // CRIAR AS QUESTÕES
    quiz.questoes.forEach((questao, indice) => {

        const artigo = document.createElement("article");
        artigo.className = "questao";

        const titulo = document.createElement("h3");
        titulo.textContent = questao.pergunta;

        artigo.appendChild(titulo);

        questao.alternativas.forEach((alternativa, opcao) => {

            const label = document.createElement("label");
            label.className = "alternativa";

            const input = document.createElement("input");

            input.type = "radio";
            input.name = "questao" + indice;
            input.value = opcao;
            input.required = true;

            const texto = document.createElement("span");
            texto.textContent = alternativa;

            label.appendChild(input);
            label.appendChild(texto);

            artigo.appendChild(label);

        });

        questoesContainer.appendChild(artigo);

    });

    atualizarProgresso();

    areaQuiz.hidden = false;

    areaQuiz.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// ATUALIZAR A BARRA DE PROGRESSO
function atualizarProgresso() {

    if (!temaAtual) return;

    const total = quizzes[temaAtual].questoes.length;

    const respondidas = document.querySelectorAll(
        "#questoes input:checked"
    ).length;

    contador.textContent =
        respondidas + " de " + total + " questões";

    barraPreenchida.style.width =
        (respondidas / total * 100) + "%";

}


// ACOMPANHAR AS RESPOSTAS
questoesContainer.addEventListener("change", function(event) {

    if (event.target.matches('input[type="radio"]')) {
        atualizarProgresso();
    }

});


// SELECIONAR O CONTEÚDO
cards.forEach(card => {

    card.addEventListener("click", function() {

        abrirQuiz(card.dataset.tema);

    });

});


// FINALIZAR E CORRIGIR O QUIZ
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!formulario.reportValidity()) {
        return;
    }

    const quiz = quizzes[temaAtual];

    let acertos = 0;

    quiz.questoes.forEach((questao, indice) => {

        const resposta = formulario.querySelector(
            'input[name="questao' + indice + '"]:checked'
        );

        if (resposta && Number(resposta.value) === questao.correta) {
            acertos++;
        }

    });

    const total = quiz.questoes.length;

    // EXIBIR RESULTADO
    pontuacao.textContent =
        "Você acertou " + acertos + " de " + total + " questões!";

    if (acertos === total) {

        mensagem.textContent =
            "Excelente! Você acertou todas as questões!";

    } else if (acertos >= Math.ceil(total / 2)) {

        mensagem.textContent =
            "Muito bem! Você demonstrou que compreendeu boa parte do conteúdo.";

    } else {

        mensagem.textContent =
            "Continue estudando! Que tal revisar o conteúdo e tentar novamente?";

    }

    formulario.hidden = true;
    resultado.hidden = false;

    resultado.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// REFAZER O QUIZ
refazer.addEventListener("click", function() {

    abrirQuiz(temaAtual);

});


// VOLTAR PARA A ESCOLHA DOS CONTEÚDOS
function escolherOutro() {

    formulario.reset();

    resultado.hidden = true;
    formulario.hidden = false;

    areaQuiz.hidden = true;

    temaAtual = null;

    barraPreenchida.style.width = "0%";
    contador.textContent = "0 de 5 questões";

    document.querySelector(".escolha").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// EVENTOS DOS BOTÕES
voltar.addEventListener("click", escolherOutro);
novoQuiz.addEventListener("click", escolherOutro);
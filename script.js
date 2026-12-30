
/* =========================================
   PERFIS PROFISSIONAIS
========================================= */

const PERFIS = {

    geral: {
        nome: "Visão geral",

        texto: "Desenvolvedor em formação, com experiência profissional em tecnologia e interesse em criar soluções digitais, sites e sistemas para pessoas e empresas.",

        ordem: {
            python: 0,
            sql: 1,
            claude: 2
        },

        destaque: []
    },

    web: {
        nome: "Desenvolvimento Web",

        texto: "Desenvolvimento de sites e aplicações web, com foco em criar experiências digitais modernas, funcionais e adaptadas às necessidades de empresas e empreendedores.",

        ordem: {
            python: 0,
            sql: 1,
            claude: 2
        },

        destaque: []
    },

    automacao: {
        nome: "Python e Automação",

        texto: "Desenvolvimento com Python, automação de tarefas, integração de sistemas e criação de soluções que simplificam processos e reduzem atividades manuais.",

        ordem: {
            python: 0,
            sql: 1,
            claude: 2
        },

        destaque: ["python"]
    },

    dados: {
        nome: "Dados e SQL",

        texto: "Foco em banco de dados, consultas SQL, modelagem e utilização de Python para manipulação e análise de informações.",

        ordem: {
            sql: 0,
            python: 1,
            claude: 2
        },

        destaque: ["sql", "python"]
    },

    ia: {
        nome: "Inteligência Artificial",

        texto: "Exploração de inteligência artificial generativa para prototipar, automatizar processos e desenvolver soluções integradas com Python e APIs.",

        ordem: {
            claude: 0,
            python: 1,
            sql: 2
        },

        destaque: ["claude", "python"]
    }

};

/* =========================================
   ELEMENTOS
========================================= */

const elementoPerfis = document.querySelector("#perfis");
const elementoLead = document.querySelector("#lead");
const elementoStack = document.querySelector("#stack-grid");
const botaoTema = document.querySelector("#tema");

/* =========================================
   ARMAZENAMENTO
========================================= */

function guardar(chave, valor) {

    try {
        localStorage.setItem(chave, valor);

    } catch (erro) {
        console.warn("Não foi possível salvar a preferência.", erro);
    }

}

function ler(chave) {

    try {
        return localStorage.getItem(chave);

    } catch (erro) {
        return null;
    }

}

/* =========================================
   PERFIS PROFISSIONAIS
========================================= */

function aplicarPerfil(chave) {

    const perfil = PERFIS[chave];

    if (!perfil) return;

    elementoLead.textContent = perfil.texto;

    const cards = Array.from(
        elementoStack.querySelectorAll(".card")
    );

    cards.sort((a, b) => {

        const ordemA = perfil.ordem[a.dataset.k] ?? 99;
        const ordemB = perfil.ordem[b.dataset.k] ?? 99;

        return ordemA - ordemB;

    });

    cards.forEach(card => {

        elementoStack.appendChild(card);

        const chaveCard = card.dataset.k;

        card.classList.toggle(
            "hl",
            perfil.destaque.includes(chaveCard)
        );

    });

    document.querySelectorAll(".perfil-btn").forEach(botao => {

        const selecionado = botao.dataset.perfil === chave;

        botao.classList.toggle("ativo", selecionado);

        botao.setAttribute(
            "aria-pressed",
            String(selecionado)
        );

    });

    guardar("perfil", chave);

}

/* =========================================
   CRIAÇÃO DOS BOTÕES
========================================= */

function criarPerfis() {

    Object.entries(PERFIS).forEach(([chave, perfil]) => {

        const botao = document.createElement("button");

        botao.type = "button";
        botao.className = "perfil-btn";
        botao.textContent = perfil.nome;
        botao.dataset.perfil = chave;

        botao.addEventListener("click", () => {
            aplicarPerfil(chave);
        });

        elementoPerfis.appendChild(botao);

    });

}

/* =========================================
   TEMA CLARO E ESCURO
========================================= */

function aplicarTema(tema) {

    document.documentElement.dataset.theme = tema;

    botaoTema.textContent =
        tema === "dark" ? "Tema claro" : "Tema escuro";

    botaoTema.setAttribute(
        "aria-label",
        tema === "dark"
            ? "Ativar tema claro"
            : "Ativar tema escuro"
    );

    guardar("tema", tema);

}

function alternarTema() {

    const temaAtual =
        document.documentElement.dataset.theme || "dark";

    const novoTema =
        temaAtual === "dark" ? "light" : "dark";

    aplicarTema(novoTema);

}

/* =========================================
   ANIMAÇÕES DE INTERFACE
========================================= */

function iniciarAnimacoes() {

    const elementos = document.querySelectorAll(
        ".card, .secao__cabecalho, .sobre__conteudo, .servicos__cta"
    );

    if (!("IntersectionObserver" in window)) {
        elementos.forEach(elemento => {
            elemento.classList.add("visivel");
        });
        return;
    }

    const observador = new IntersectionObserver(
        (entradas, observer) => {

            entradas.forEach(entrada => {

                if (entrada.isIntersecting) {

                    entrada.target.classList.add("visivel");

                    observer.unobserve(entrada.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    elementos.forEach(elemento => {

        elemento.classList.add("revelar");
        observador.observe(elemento);

    });

}

/* =========================================
   INICIALIZAÇÃO
========================================= */

function iniciar() {

    criarPerfis();

    const perfilSalvo = ler("perfil");

    const perfilInicial =
        PERFIS[perfilSalvo] ? perfilSalvo : "geral";

    aplicarPerfil(perfilInicial);

    const temaSalvo = ler("tema");

    const temaInicial =
        temaSalvo === "light" || temaSalvo === "dark"
            ? temaSalvo
            : "dark";

    aplicarTema(temaInicial);

    botaoTema.addEventListener("click", alternarTema);

    iniciarAnimacoes();

}

iniciar();

// ==========================================================
// LIVROS DA BIBLIOTECA DIGITAL HUAMBO
// Este arquivo serve a página inicial e o catálogo.
// Para mexer nos livros, só as partes 1 e 2 abaixo importam.
// ==========================================================


// ==========================================
// 1. CATEGORIAS
// ==========================================
// "chave": "Nome que aparece no site"
// A chave é o que se escreve no livro (sem acento, minúscula).
// As pílulas do catálogo são criadas a partir desta lista, e só
// aparecem as categorias que têm pelo menos um livro.
// Para criar uma categoria nova, acrescente uma linha aqui.

const categorias = {
    "romance":           "Romance",
    "ciencia":           "Ciência",
    "religiao":          "Religião",
    "biografia":         "Biografia",
    "terror":            "Terror",
    "fantasia":          "Fantasia",
    "classicos":         "Clássicos",
    "ficcao-cientifica": "Ficção científica",
    "enciclopedia":      "Enciclopédia",
    "linguagem":         "Linguagem"
};


// ==========================================
// 2. LISTA DE LIVROS
// ==========================================
// Para adicionar um livro: copie uma linha, cole no fim da lista
// (antes do ];), mude os valores e ponha vírgula na linha de cima.
//   titulo:     nome do livro
//   autor:      nome do autor
//   categoria:  uma chave da lista de categorias acima
//   capa:       arquivo dentro de imagens/livros/ (opcional: sem
//               capa, usa a imagem padrão)
//   disponivel: true (disponível) ou false (indisponível)
// Os 8 primeiros da lista aparecem na página inicial.

const livros = [
    { titulo: "Explorando o Cosmos-A jornada de um Astronauta", autor: "Joseph A. Masterson", categoria: "ciencia", capa: "comos.jpeg", disponivel: false },
    { titulo: "Alma Gémea", autor: "Maryanne Colt", categoria: "romance", capa: "alma gemea.jpeg", disponivel: true },
    { titulo: "Descança em Deus", autor: "Joanna Weaver", categoria: "religiao", capa: "descanca.jpeg", disponivel: false },
    { titulo: "Graven Hill", autor: "Márcio Rey", categoria: "fantasia", capa:"graven.png", disponivel: true },
    { titulo: "Está Chovendo Estrelas", autor: "Ana Santos", categoria: "romance", capa: "estrelas.jpeg", disponivel: true },
    { titulo: "Grandes Palavras,Pequenas Ações", autor: "Joana Santos", categoria: "biografia", capa: "grandesP.jpeg", disponivel: true },
    { titulo: "O Sussurro Atrás da Porta", autor: "Tim Castro", categoria: "terror", capa: "o sussurro.jpeg", disponivel: true },
    { titulo: "Orei por você", autor: "Kell Carvalho", categoria: "romance", capa: "orei por vc.jpeg", disponivel: false },
    { titulo: "Como interpretar Sonhos e visões", autor: "Perry Stone", categoria: "religiao", capa: "sonhos.jpeg", disponivel: true },
    { titulo: "Cinzas na boca", autor: "Brenda Navarro", categoria: "linguagem", capa:"cinzas.jpeg", disponivel: true },
    { titulo: "Quando a História e os Sonhos se Confundem", autor: "Cesário Sousa", categoria: "fantasia", capa:"confundem.jpeg", disponivel: true },
    { titulo: "O Diario de Um Cão Ventureiro", autor: "João Silva", categoria: "fantasia", capa:"diario.jpeg", disponivel: false },
    { titulo: "Dragão de Cristal", autor: "Gabriela Perreira", categoria: "ficcao-cientifica", capa:"dragao.jpeg", disponivel: true },
    { titulo: "Harry Potter e a Pedra Filosofal", autor: "J.K. Rowling", categoria: "fantasia", capa:"harry.jpeg", disponivel: true },
    { titulo: "A Mala Vermelha", autor: "Eva Uviedo", categoria: "romance", capa:"mala.jpeg", disponivel: false },
    { titulo: "A Vendedora de Pergaminhos", autor: "Elizabeth Biscarra", categoria: "ficcao-cientifica", capa:"vendedora.jpeg", disponivel: true },
    { titulo: "1984", autor: "George Orwell", categoria: "ficcao-cientifica", capa:"1984.jpg", disponivel: true },
    { titulo: "Memorias da Infância", autor: "Helena Figueiredo", categoria: "biografia", capa:"memorias.jpeg", disponivel: true },
    { titulo: "Torto Arado", autor: "Itamar Vieira Junior", categoria: "enciclopedia", capa:"torto.jpeg", disponivel: false },
    { titulo: "Dicionario Basico da Lingua Portuguesa", autor: "Vários Autores", categoria: "linguagem", capa:"dicionario1.jpg", disponivel: true },
    { titulo: "Dicionário Português no Estrangeiro", autor: "Vários Autores", categoria: "linguagem", capa:"dicionario2.jpg", disponivel: false }
];


// ==========================================
// 3. FERRAMENTAS
// ==========================================

// Tira acentos e maiúsculas: "Ciência" vira "ciencia".
// Serve para a busca achar "ciencia" mesmo escrevendo sem acento.
function normalizar(texto) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

// Troca símbolos como " e < por versões seguras, para um título com
// aspas não quebrar o HTML do cartão.
function proteger(texto) {
    return texto
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

// Há uma sessão iniciada? (cookie ou localStorage)
function temSessao() {
    const cookie = document.cookie
        .split("; ")
        .find(linha => linha.startsWith("sessaoBiblioteca="));

    return Boolean(cookie || localStorage.getItem("usuarioLogado"));
}


// ==========================================
// 4. CRIAR CARTÕES DOS LIVROS
// ==========================================

function criarCartao(livro) {

    const classeStatus = livro.disponivel ? "disponivel" : "indisponivel";
    const textoStatus = livro.disponivel ? "Disponível" : "Indisponível";

    // Sem capa, usa a imagem padrão
    const caminhoCapa = livro.capa
        ? "imagens/livros/" + livro.capa
        : "imagens/books.png";

    // Nome bonito da categoria (se a chave não existir, mostra a chave)
    const nomeCategoria = categorias[livro.categoria] || livro.categoria;

    const titulo = proteger(livro.titulo);

    return `
        <article class="livro ${classeStatus}" data-titulo="${titulo}">

            <img
                class="livro-capa"
                src="${caminhoCapa}"
                alt="Capa do livro ${titulo}"
            >

            <div class="livro-info">

                <h3 class="livro-titulo">${titulo}</h3>

                <p class="livro-autor">${proteger(livro.autor)}</p>

                <span class="livro-categoria">${nomeCategoria}</span>

                <span class="livro-status ${classeStatus}">
                    ${textoStatus}
                </span>

            </div>

        </article>
    `;
}


// ==========================================
// 5. ELEMENTOS DA PÁGINA
// ==========================================
// Cada página tem só alguns destes. Os que não existirem ficam
// "null", e o código abaixo confere antes de usar.

const listaLivros = document.querySelector("#lista-livros");
const pilulas = document.querySelector("#pilulas");
const formBusca = document.querySelector("#form-busca");
const campoBusca = document.querySelector("#busca");
const semResultados = document.querySelector("#sem-resultados");
const sugestoes = document.querySelector("#titulos");

const modalIndisponivel = document.querySelector("#modal-indisponivel");
const fecharIndisponivel = document.querySelector("#fechar-indisponivel");
const confirmarIndisponivel = document.querySelector("#confirmar-indisponivel");


// ==========================================
// 6. MOSTRAR, FILTRAR E PESQUISAR
// ==========================================

// Filtro escolhido: "todos", "disponiveis" ou uma chave de categoria
let filtroAtivo = "todos";

// Texto digitado na busca
let textoBusca = "";

// Coloca uma lista de livros na página
function mostrarLivros(lista) {

    let html = "";

    lista.forEach(function(livro) {
        html += criarCartao(livro);
    });

    listaLivros.innerHTML = html;
}

// Devolve só os livros que passam no filtro E na busca
function filtrarLivros() {

    const busca = normalizar(textoBusca.trim());

    return livros.filter(function(livro) {

        let passaFiltro;

        if (filtroAtivo === "todos") {
            passaFiltro = true;
        } else if (filtroAtivo === "disponiveis") {
            passaFiltro = livro.disponivel;
        } else {
            passaFiltro = livro.categoria === filtroAtivo;
        }

        // A busca olha o título, o autor e o nome da categoria
        const nomeCategoria = categorias[livro.categoria] || livro.categoria;

        const passaBusca = normalizar(livro.titulo + " " + livro.autor + " " + nomeCategoria).includes(busca);

        return passaFiltro && passaBusca;
    });
}

// Redesenha o catálogo com o filtro e a busca atuais
function atualizarCatalogo() {

    const resultado = filtrarLivros();

    mostrarLivros(resultado);

    if (semResultados) {
        semResultados.hidden = resultado.length > 0;
    }
}

// Cria as pílulas: Todos, Disponíveis e uma por categoria usada
function criarPilulas() {

    const usadas = Object.keys(categorias).filter(function(chave) {
        return livros.some(function(livro) {
            return livro.categoria === chave;
        });
    });

    const itens = [["todos", "Todos"], ["disponiveis", "Disponíveis"]];

    usadas.forEach(function(chave) {
        itens.push([chave, categorias[chave]]);
    });

    let html = "";

    itens.forEach(function(item) {

        const ativa = item[0] === filtroAtivo;

        html += `<button type="button"
                    class="livro-categoria pilula${ativa ? " ativa" : ""}"
                    data-filtro="${item[0]}"
                    aria-pressed="${ativa}">${item[1]}</button>`;
    });

    pilulas.innerHTML = html;
}

// Mostra os livros ao abrir a página
if (listaLivros) {

    // data-limite="8" (página inicial): só os 8 primeiros.
    // Sem data-limite (catálogo): todos, com filtro e busca.
    const limite = Number(listaLivros.dataset.limite);

    if (limite) {
        mostrarLivros(livros.slice(0, limite));
    } else {
        atualizarCatalogo();
    }
}

// Pílulas: criar e reagir ao clique
if (pilulas) {

    criarPilulas();

    pilulas.addEventListener("click", function(event) {

        const botao = event.target.closest(".pilula");

        if (!botao) {
            return;
        }

        filtroAtivo = botao.dataset.filtro;

        // Marca só a pílula clicada
        pilulas.querySelectorAll(".pilula").forEach(function(pilula) {
            const ativa = pilula === botao;
            pilula.classList.toggle("ativa", ativa);
            pilula.setAttribute("aria-pressed", ativa);
        });

        atualizarCatalogo();
    });
}

// Busca: filtra a cada letra digitada
if (campoBusca) {

    campoBusca.addEventListener("input", function() {
        textoBusca = campoBusca.value;
        atualizarCatalogo();
    });
}

// Enter na busca não deve recarregar a página
if (formBusca) {

    formBusca.addEventListener("submit", function(event) {
        event.preventDefault();
    });
}

// Sugestões de títulos para a barra de pesquisa
if (sugestoes) {

    livros.forEach(function(livro) {

        const opcao = document.createElement("option");
        opcao.value = livro.titulo;
        sugestoes.appendChild(opcao);
    });
}


// ==========================================
// 7. SELECIONAR UM LIVRO
// ==========================================

if (listaLivros) {

    listaLivros.addEventListener("click", function(event) {

        // Identificar o cartão clicado
        const cartao = event.target.closest(".livro");

        if (!cartao) {
            return;
        }

        // Procurar o livro na lista
        const titulo = cartao.dataset.titulo;

        const livroEscolhido = livros.find(function(livro) {
            return livro.titulo === titulo;
        });

        // Livro indisponível: abre a janela de aviso
        if (!livroEscolhido || !livroEscolhido.disponivel) {

            if (modalIndisponivel) {
                modalIndisponivel.hidden = false;
            } else {
                alert("Este livro não está disponível no momento. Por favor, escolha outro livro.");
            }

            return;
        }

        // Guardar o livro selecionado
        sessionStorage.setItem("livroSelecionado", titulo);

        // Com sessão vai direto ao pedido; sem sessão, à página de acesso
        if (temSessao()) {
            window.location.href = "pedido.html";
        } else {
            window.location.href = "acesso.html";
        }
    });
}


// ==========================================
// 8. FECHAR A JANELA DE INDISPONIBILIDADE
// ==========================================

if (modalIndisponivel) {

    // Botão X
    fecharIndisponivel.addEventListener("click", function() {
        modalIndisponivel.hidden = true;
    });

    // Botão Entendi
    confirmarIndisponivel.addEventListener("click", function() {
        modalIndisponivel.hidden = true;
    });

    // Clicar fora da janela
    modalIndisponivel.addEventListener("click", function(event) {

        if (event.target === modalIndisponivel) {
            modalIndisponivel.hidden = true;
        }
    });
}

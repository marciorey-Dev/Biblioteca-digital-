// ==========================================================
// PEDIDO DE EMPRÉSTIMO
// 1. Livro e sessão   2. Medidor de dias   3. Confirmar pedido
// 4. Imprimir ou guardar o comprovativo   5. Terminar sessão
// ==========================================================


// ==========================================
// 1. LIVRO SELECIONADO E SESSÃO
// ==========================================

const livroSelecionado = sessionStorage.getItem("livroSelecionado");

// O nome do livro é o título do formulário
const tituloLivro = document.querySelector("#titulo-livro");
tituloLivro.textContent = livroSelecionado || "Nenhum livro selecionado";

// Elementos do formulário
const formulario = document.querySelector("#formulario");
const mensagem = document.querySelector("#mensagem");
const botaoConfirmar = document.querySelector("#confirmar-emprestimo");

// Sem livro escolhido não há o que pedir
if (!livroSelecionado) {
    botaoConfirmar.disabled = true;
    mensagem.textContent = "Escolha um livro no catálogo antes de fazer o pedido.";
}

// Descobrir quem está com a sessão iniciada (cookie ou localStorage)
const cookie = document.cookie
    .split("; ")
    .find(linha => linha.startsWith("sessaoBiblioteca="));

let emailSessao = localStorage.getItem("usuarioLogado");

if (cookie) {
    emailSessao = decodeURIComponent(cookie.substring("sessaoBiblioteca=".length));
}

const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

const usuario = usuarios.find(function(user) {
    return user.email.toLowerCase() === (emailSessao || "").toLowerCase();
});

const boasVindas = document.querySelector("#boas-vindas");
const terminarSessao = document.querySelector("#terminar-sessao");

if (usuario) {
    /* IMPLEMENTAÇÃO FUTURA! MOSTRAR O NOME DO USUARIO E O BOTÃO DE TERMINAR SESSÃO*/
   // boasVindas.textContent = "Olá, " + usuario.nome + "!";
  //  terminarSessao.hidden = false;

    // Preencher nome e e-mail (continuam editáveis)
    document.querySelector("#nome").value = usuario.nome;
    document.querySelector("#email").value = usuario.email;

} else {

    boasVindas.textContent = "Não há sessão iniciada.";
}


// ==========================================
// 2. MEDIDOR DE DIAS
// ==========================================
// O empréstimo começa hoje. O medidor escolhe quantos dias, e a
// data de devolução é calculada a partir daí.

const medidorDias = document.querySelector("#dias");
const textoDias = document.querySelector("#dias-valor");
const textoInicio = document.querySelector("#data-inicio");
const textoDevolucao = document.querySelector("#data-devolucao");

function formatarData(data) {
    return data.toLocaleDateString("pt-PT");
}

function atualizarPeriodo() {

    const dias = Number(medidorDias.value);

    const inicio = new Date();

    const devolucao = new Date();
    devolucao.setDate(devolucao.getDate() + dias);

    textoDias.textContent = dias + (dias === 1 ? " dia" : " dias");
    textoInicio.textContent = formatarData(inicio);
    textoDevolucao.textContent = formatarData(devolucao);

    return { dias: dias, inicio: inicio, devolucao: devolucao };
}

// Recalcular sempre que o medidor se mexer
medidorDias.addEventListener("input", atualizarPeriodo);

atualizarPeriodo();


// ==========================================
// 3. CONFIRMAR O PEDIDO
// ==========================================

const cartaoPedido = document.querySelector("#cartao-pedido");
const comprovativo = document.querySelector("#comprovativo");

// O botão é do tipo "submit": o navegador confere os campos
// obrigatórios sozinho, e só chama este código se estiver tudo certo.
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!livroSelecionado) {
        return;
    }

    const periodo = atualizarPeriodo();

    // Preencher o comprovativo
    document.querySelector("#comprovativo-nome").textContent = document.querySelector("#nome").value;
    document.querySelector("#comprovativo-email").textContent = document.querySelector("#email").value;
    document.querySelector("#comprovativo-morada").textContent = document.querySelector("#endereco").value;
    document.querySelector("#comprovativo-telefone").textContent = document.querySelector("#telefone").value;

    document.querySelector("#comprovativo-livro").textContent = livroSelecionado;
    document.querySelector("#comprovativo-pedido").textContent = formatarData(new Date());
    document.querySelector("#comprovativo-inicio").textContent = formatarData(periodo.inicio);
    document.querySelector("#comprovativo-prazo").textContent = textoDias.textContent;
    document.querySelector("#comprovativo-devolucao").textContent = formatarData(periodo.devolucao);

    // Trocar o formulário pelo comprovativo
    cartaoPedido.hidden = true;
    comprovativo.hidden = false;

    window.scrollTo({ top: 0 });
});


// ==========================================
// 4. IMPRIMIR OU GUARDAR O COMPROVATIVO
// ==========================================
// Os dois botões abrem a janela de impressão. Para guardar em PDF,
// a pessoa escolhe "Guardar como PDF" como impressora. O CSS
// (@media print) faz sair só o comprovativo.

const guardarPDF = document.querySelector("#guardar-pdf");
const imprimir = document.querySelector("#imprimir");

const tituloOriginal = document.title;

guardarPDF.addEventListener("click", function() {

    // O título da página vira o nome sugerido do arquivo PDF
    document.title = "Comprovativo - " + livroSelecionado;

    window.print();
});

imprimir.addEventListener("click", function() {
    window.print();
});

window.addEventListener("afterprint", function() {
    document.title = tituloOriginal;
});


// ==========================================
// 5. TERMINAR SESSÃO
// ==========================================

terminarSessao.addEventListener("click", function() {

    // Eliminar o cookie da sessão
    document.cookie = "sessaoBiblioteca=; max-age=0; path=/; SameSite=Lax";

    // Remover a identificação do utilizador e o livro escolhido
    localStorage.removeItem("usuarioLogado");
    sessionStorage.removeItem("livroSelecionado");

    window.location.href = "index.html";
});

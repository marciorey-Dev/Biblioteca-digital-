// Procurar o cookie da sessão
function verificarSessao() {

    const cookie = document.cookie
        .split("; ")
        .find(linha => linha.startsWith("sessaoBiblioteca="));

    // Verificar se o cookie existe
    if (cookie) {

        // Recuperar o email guardado no cookie
        const email = decodeURIComponent(
            cookie.split("=")[1]
        );

        // Apresentar uma mensagem de boas-vindas
        const boasVindas = document.querySelector("#boas-vindas");

        if (boasVindas) {
            boasVindas.textContent = "Bem-vindo(a) à Biblioteca Digital, " + email + "!";
        }

    }

}

// Executar a verificação
verificarSessao();
// Selecionar o botão de terminar sessão
const botaoTerminar = document.querySelector("#terminar-sessao");

if (botaoTerminar) {

    botaoTerminar.addEventListener("click", function() {

        // Eliminar o cookie da sessão
        document.cookie = "sessaoBiblioteca=; max-age=0; path=/; SameSite=Lax";

        // Remover a sessão do localStorage
        localStorage.removeItem("usuarioLogado");

        // Informar o utilizador
        alert("Sessão terminada com sucesso!");

        // Voltar à página inicial
        window.location.href = "index.html";

    });

}
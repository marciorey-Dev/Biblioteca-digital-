 
// Selecionar o formulário de cadastro
const formularioCadastro = document.querySelector("#form-cadastro");

// Escutar o envio do formulário
if (formularioCadastro) {

    formularioCadastro.addEventListener("submit", async function(event) {

        // Impedir o recarregamento da página
        event.preventDefault();

        // Capturar os dados do formulário
        const nome = document.querySelector("#nome").value.trim();

        const email = document.querySelector("#email").value.trim().toLowerCase();

        const senha = document.querySelector("#senha").value;

        const confirmarSenha = document.querySelector("#confirmar-senha").value;

        // Verificar se as palavras-passe são iguais
        if (senha !== confirmarSenha) {

            alert("As palavras-passe não coincidem!");
            return;
        }

        // Consultar utilizadores guardados
        const usuarios = JSON.parse(
            localStorage.getItem("usuarios")
        ) || [];

        // Verificar se o e-mail já existe
        const existe = usuarios.find(
            usuario => usuario.email.toLowerCase() === email.toLowerCase()
        );

        if (existe) {

            alert("Este e-mail já está registado!");
            return;
        }

        // Transformar a palavra-passe em dados
        const dados = new TextEncoder().encode(senha);

        // Criar o hash SHA-256
        const hash = await crypto.subtle.digest("SHA-256", dados);

        // Converter o hash para texto hexadecimal
        const senhaHash = Array.from(new Uint8Array(hash))
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");

        // Criar o objeto do novo utilizador
        const novoUsuario = {
            nome: nome,
            email: email,
            senhaHash: senhaHash
        };

        // Adicionar o utilizador ao array
        usuarios.push(novoUsuario);

        // Guardar os utilizadores permanentemente
        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        // Criar cookie para iniciar a sessão durante 30 dias
        document.cookie = "sessaoBiblioteca=" + encodeURIComponent(email) +
            "; max-age=" + (30 * 24 * 60 * 60) +
            "; path=/; SameSite=Lax";

        // Guardar a sessão do utilizador
        localStorage.setItem("usuarioLogado", email);

        // Informar que a conta foi criada
        alert("Conta criada com sucesso!");

        // Verificar se existe um livro selecionado
        const livroSelecionado = sessionStorage.getItem("livroSelecionado");

        if (livroSelecionado) {

            // Encaminhar para o pedido do livro escolhido
            window.location.href = "pedido.html";

        } else {

            // Se não houver livro selecionado, ir para o catálogo
            window.location.href = "index.html";

        }

    });

}
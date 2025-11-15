// =====================================
// VALIDAÇÃO DO FORMULÁRIO DE CONTATO
// =====================================

const form = document.getElementById("formContato");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let mensagem = document.getElementById("mensagem").value.trim();

    // Validação simples
    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    // Validação de e-mail
    let padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!padraoEmail.test(email)) {
        alert("Por favor, insira um e-mail válido.");
        return;
    }

    // Se tudo estiver correto
    alert("Mensagem enviada com sucesso!");

    // Limpa campos
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("mensagem").value = "";
});

// =====================================
// BOTÃO DE ALTERAR TEMA (CLARO/ESCURO)
// =====================================

// Cria o botão dinamicamente
const botaoTema = document.createElement("button");
botaoTema.id = "toggleTheme";
botaoTema.textContent = "Alternar Tema";
document.body.appendChild(botaoTema);

// Alternância do tema
botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

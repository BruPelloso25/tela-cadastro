document.getElementById("cadastroForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let telefone = document.getElementById("telefone").value.trim();
    let senha = document.getElementById("senha").value.trim();
    let confirmarSenha = document.getElementById("confirmarSenha").value.trim();

    document.querySelectorAll(".erro").forEach(el => el.textContent = "");

    let valido = true;

    if (nome === "") {
        document.getElementById("erroNome").textContent = "Nome obrigatório.";
        valido = false;
    }

    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById("erroEmail").textContent = "E-mail inválido.";
        valido = false;
    }

    if (telefone === "") {
        document.getElementById("erroTelefone").textContent = "Telefone obrigatório.";
        valido = false;
    }

    if (senha.length < 6) {
        document.getElementById("erroSenha").textContent = "Senha mínimo 6 caracteres.";
        valido = false;
    }

    if (senha !== confirmarSenha) {
        document.getElementById("erroConfirmarSenha").textContent = "Senhas não coincidem.";
        valido = false;
    }

    if (!valido) return;

    let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

    if (clientes.find(c => c.email === email)) {
        document.getElementById("erroEmail").textContent = "E-mail já cadastrado.";
        return;
    }

    let cliente = { nome, email, telefone, senha };

    clientes.push(cliente);

    localStorage.setItem("clientes", JSON.stringify(clientes));

    document.getElementById("mensagemSucesso").textContent = "Cadastro realizado com sucesso!";

    setTimeout(() => {
        window.location.href = "login.html";
    }, 1500);
});
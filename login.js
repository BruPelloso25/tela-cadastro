document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let senha = document.getElementById("senha").value.trim();

    let mensagemErro = document.getElementById("mensagemErro");
    let mensagemSucesso = document.getElementById("mensagemSucesso");

    mensagemErro.textContent = "";
    mensagemSucesso.textContent = "";

    let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

    let cliente = clientes.find(c => c.email === email);

    if (!cliente) {
        mensagemErro.textContent = "E-mail não encontrado";
        return;
    }

    if (cliente.senha !== senha) {
        mensagemErro.textContent = "Senha incorreta";
        return;
    }

    localStorage.setItem("clienteLogado", JSON.stringify(cliente));

    mensagemSucesso.textContent = "Login realizado com sucesso!";

    setTimeout(() => {
        window.location.href = "principal.html";
    }, 1500);
});
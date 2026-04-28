function validarLogin() {
    var usuario = document.getElementById("usuario").value.trim();
    var senha = document.getElementById("senha").value.trim();

    if (!usuario || !senha) {
        alert("Por favor, digite usuário e senha antes de entrar.");
        return;
    }

    window.location.href = 'tela_inicial.html';
}

const login = document.getElementById("login");
const cadastro = document.getElementById("cadastro");

const irCadastro = document.getElementById("ir-cadastro");
const irLogin = document.getElementById("ir-login");

irCadastro.addEventListener("click", function() {
    login.classList.add("escondido");
    cadastro.classList.remove("escondido");
});

irLogin.addEventListener("click", function() {
    cadastro.classList.add("escondido");
    login.classList.remove("escondido");
});
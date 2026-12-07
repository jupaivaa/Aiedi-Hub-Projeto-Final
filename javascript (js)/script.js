const botaoMenu = document.getElementById('botao-menu');
const listaNav = document.getElementById('nav-lista');

botaoMenu.addEventListener('click', function () {
    listaNav.classList.toggle('aberto');
});

const dropdown = document.getElementById('dropdown');
const botaoDropdown = document.getElementById('dropdown-botao');
botaoDropdown.addEventListener('click', function () {
    dropdown.classList.toggle('aberto');
});

document.addEventListener('click', function (evento) {
    if (!dropdown.contains(evento.target)) {
        dropdown.classList.remove('aberto');
    }
});

const cards = document.querySelectorAll('.card');

cards.forEach(function (card, indice) {
    card.classList.add('animavel'); 

    setTimeout(function () {
        card.classList.add('visivel'); 
    }, 300 + indice * 150);
});
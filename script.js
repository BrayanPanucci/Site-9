// Funções de acessibilidade
const botaoAumentar = document.getElementById("aumentar-fonte");
const botaoDiminuir = document.getElementById("diminuir-fonte");
const botaoContraste = document.getElementById("alterna-contraste");

let tamanhoFonte = 100;

botaoAumentar.addEventListener("click", () => {
    tamanhoFonte += 10;
    document.body.style.fontSize = tamanhoFonte + "%";
});

botaoDiminuir.addEventListener("click", () => {
    if (tamanhoFonte > 60) {
        tamanhoFonte -= 10;
        document.body.style.fontSize = tamanhoFonte + "%";
    }
});

botaoContraste.addEventListener("click", () => {
    document.body.classList.toggle("contraste");
});

// Animações com ScrollReveal
ScrollReveal().reveal("h1, h2, .img-fluid, .formulario", {
    duration: 1000,
    distance: "50px",
    easing: "ease-in-out",
    origin: "bottom"
});
console.log("Bem-vindo ao site do Sport Club Internacional!");

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", () => {
        alert(card.querySelector("h3").textContent);
    });
});
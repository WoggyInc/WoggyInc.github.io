const background = document.querySelector(".background");
const logo = document.querySelector(".logo");
const gavispinTN = document.querySelector(".gravispin");

window.addEventListener("scroll", () => {
    const y = window.scrollY;

    background.style.transform = `translateY(${y * 0.5}px)`;

    logo.style.transform = `translateY(${y * 0.4}px)`;
});
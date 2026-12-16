const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const writeupButton = document.querySelector(".writeup-toggle");
const writeupContent = document.querySelector(".writeup-content");

writeupButton.addEventListener("click", () => {
  const isOpen = writeupContent.classList.toggle("is-open");
  writeupButton.setAttribute("aria-expanded", String(isOpen));
  writeupButton.innerHTML = isOpen ? 'Close writeup <span>↑</span>' : 'Read full writeup <span>↓</span>';
});

document.getElementById("year").textContent = new Date().getFullYear();

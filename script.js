const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  menuToggle.classList.toggle("active", !isOpen);
  primaryNav.classList.toggle("open", !isOpen);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    menuToggle.classList.remove("active");
    primaryNav.classList.remove("open");
  });
});

const revealElements = document.querySelectorAll(".reveal");
revealElements.forEach((element, index) => {
  window.setTimeout(() => element.classList.add("visible"), 120 * (index + 1));
});

document.getElementById("year").textContent = new Date().getFullYear();

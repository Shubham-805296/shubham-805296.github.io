// Typing effect in Hero section
const roles = ["Web Apps", "Clean UIs", "Python Scripts", "AI Solutions"];
const typedEl = document.getElementById("typed");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const current = roles[roleIndex];
  typedEl.textContent = isDeleting
    ? current.slice(0, --charIndex)
    : current.slice(0, ++charIndex);

  let delay = isDeleting ? 55 : 95;

  if (!isDeleting && charIndex === current.length) {
    isDeleting = true;
    delay = 1400;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 300;
  }

  setTimeout(typeLoop, delay);
}

typeLoop();

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// Highlight active nav link on scroll
const links = document.querySelectorAll(".nav-links a");
const sections = [...document.querySelectorAll("section[id]")];

window.addEventListener("scroll", () => {
  const pos = window.scrollY + 140;
  for (const sec of sections) {
    if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
      links.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${sec.id}`);
      });
    }
  }
});
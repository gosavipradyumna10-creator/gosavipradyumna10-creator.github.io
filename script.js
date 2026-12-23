// P-26: the contact form uses a standard HTML POST to Apps Script,
// so there is no submit handler and no preventDefault() here.

// Mobile menu open/close
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("active"));
});

// Footer year
document.getElementById("currentYear").textContent = new Date().getFullYear();

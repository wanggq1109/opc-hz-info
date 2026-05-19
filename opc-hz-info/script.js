const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");
const contactForm = document.querySelector(".contact-form");

function updateHeader() {
  header.dataset.elevated = String(window.scrollY > 24);
}

function closeMenu() {
  header.dataset.open = "false";
  document.body.classList.remove("nav-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "打开导航菜单");
}

function toggleMenu() {
  const isOpen = header.dataset.open === "true";

  header.dataset.open = String(!isOpen);
  document.body.classList.toggle("nav-open", !isOpen);
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "打开导航菜单" : "关闭导航菜单");
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.hash === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
);

sections.forEach((section) => observer.observe(section));

menuToggle.addEventListener("click", toggleMenu);
navLinks.forEach((link) => link.addEventListener("click", closeMenu));

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const button = contactForm.querySelector("button");
  const note = contactForm.querySelector(".form-note");

  button.textContent = "已收到";
  button.disabled = true;
  note.textContent = "我们会在 1 个工作日内联系你。";
  contactForm.reset();
});

window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 860) {
    closeMenu();
  }
});

updateHeader();

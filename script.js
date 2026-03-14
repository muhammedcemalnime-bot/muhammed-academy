const navToggle = document.querySelector(".nav-toggle");
const navPanel = document.querySelector(".nav-panel");

if (navToggle && navPanel) {
  navToggle.addEventListener("click", () => {
    navPanel.classList.toggle("open");
  });
}

const navLinks = document.querySelectorAll(".site-nav a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navPanel) navPanel.classList.remove("open");
  });
});

const currentPage = (() => {
  const path = window.location.pathname.split("/").pop();
  return path && path.length ? path : "index.html";
})();

navLinks.forEach((link) => {
  const linkPath = new URL(link.href).pathname.split("/").pop();
  if (linkPath === currentPage) {
    link.classList.add("active");
  }
});

const staticForms = document.querySelectorAll(".hero-search, .newsletter-form");

staticForms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });
});

const backToTop = document.getElementById("back-to-top");

if (backToTop) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const nav = document.getElementById("primaryNav");
const navToggle = document.getElementById("navToggle");
const yearEl = document.getElementById("year");

yearEl.textContent = new Date().getFullYear();

navToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  navToggle.classList.toggle("active");
});

nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    navToggle.classList.remove("active");
  })
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document
          .querySelectorAll(".nav a")
          .forEach((anchor) => anchor.classList.remove("active"));

        const active = document.querySelector(
          `.nav a[href="#${entry.target.id}"]`
        );
        active?.classList.add("active");
      }
    });
  },
  { threshold: 0.4 }
);

document
  .querySelectorAll("section, footer")
  .forEach((section) => observer.observe(section));




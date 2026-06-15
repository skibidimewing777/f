const navToggleButton = document.querySelector("#nav-toggle");
const nav = document.querySelector("#site-nav");
const footerYear = document.querySelector("#year");

if (footerYear) {
  footerYear.textContent = new Date().getFullYear().toString();
}

if (navToggleButton && nav) {
  navToggleButton.addEventListener("click", () => {
    const isExpanded = navToggleButton.getAttribute("aria-expanded") === "true";
    navToggleButton.setAttribute("aria-expanded", String(!isExpanded));
    nav.classList.toggle("is-open");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggleButton.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    });
  });
}

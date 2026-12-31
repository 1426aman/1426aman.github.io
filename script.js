/* Enhancement only: the static page and contact form also work without JavaScript. */
(() => {
  "use strict";
  const root = document.documentElement;
  const themeButton = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  function setTheme(theme) {
    root.dataset.theme = theme;
    const light = theme === "light";
    themeButton.setAttribute("aria-pressed", String(light));
    themeButton.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    themeIcon.textContent = light ? "☾" : "☼";
  }
  let savedTheme;
  try { savedTheme = localStorage.getItem("portfolio-theme"); } catch (_) {}
  setTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme :
    (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
  themeButton.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("portfolio-theme", next); } catch (_) {}
  });

  const menuButton = document.getElementById("menuToggle");
  const nav = document.getElementById("navigation");
  function menu(open) {
    nav.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  }
  menuButton.addEventListener("click", () => menu(menuButton.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => menu(false)));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      menu(false); menuButton.focus();
    }
  });

  // The project card content remains in HTML for search engines and no-JS visitors.
  const filters = document.getElementById("filters");
  const cards = Array.from(document.querySelectorAll(".project-card"));
  const count = document.getElementById("projectCount");
  const filterButtons = Array.from(document.querySelectorAll(".filter-button"));
  filters.hidden = false;
  function filterProjects(category) {
    let visibleCount = 0;
    cards.forEach(card => {
      const show = category === "All" || card.dataset.category === category;
      card.hidden = !show;
      if (show) visibleCount++;
    });
    filterButtons.forEach(button => {
      const active = button.dataset.filter === category;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    count.textContent = visibleCount + (visibleCount === 1 ? " project" : " projects");
  }
  filterButtons.forEach(button => button.addEventListener("click", () => filterProjects(button.dataset.filter)));
  filterProjects("All");

  const emailButton = document.getElementById("copyEmail");
  const copyStatus = document.getElementById("copyStatus");
  emailButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("1426aman@gmail.com");
      copyStatus.textContent = "Email copied.";
    } catch (_) {
      copyStatus.textContent = "Copy the email address above.";
    }
  });

  // Ask about a private/local project without exposing its source.
  const message = document.getElementById("message");
  document.querySelectorAll("[data-project]").forEach(link => link.addEventListener("click", () => {
    if (!message.value.trim()) message.value = "Hi Aman, I'd like to learn more about " + link.dataset.project + ".";
  }));

  // Use the native HTTPS POST to FormSubmit. It handles delivery and spam verification.
  // The service requires recipient activation before it can forward messages.
  // Unlike the old mailto handler, we do not prevent a genuine form submission.
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const sendButton = document.getElementById("sendButton");
  form.addEventListener("submit", event => {
    if (!document.getElementById("message").value.trim() || !document.getElementById("name").value.trim()) {
      event.preventDefault();
      status.textContent = "Please enter your name and message.";
      return;
    }
    sendButton.disabled = true;
    status.textContent = "Opening secure submission…";
  });
  window.addEventListener("pageshow", () => { sendButton.disabled = false; status.textContent = ""; });
  document.getElementById("year").textContent = new Date().getFullYear();
})();

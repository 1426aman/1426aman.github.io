// ============ THEME TOGGLE ============
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  root.setAttribute("data-theme", savedTheme);
} else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
  root.setAttribute("data-theme", "light");
}
themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// ============ NAVBAR SCROLL STATE ============
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

// ============ MOBILE MENU ============
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  })
);

// ============ ACTIVE NAV HIGHLIGHT ============
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-link");
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAnchors.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === "#" + id)
        );
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => navObserver.observe(s));

// ============ SCROLL REVEAL ============
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), (i % 3) * 80);
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach((el) => revealObserver.observe(el));

// ============ TYPING ROLE ============
const roles = [
  "Computer Science Engineer",
  "UI/UX Designer",
  "Python Developer",
  "Cybersecurity Enthusiast",
];
const typedEl = document.getElementById("typed");
let rIdx = 0, cIdx = 0, deleting = false;
function typeLoop() {
  const current = roles[rIdx];
  if (!deleting) {
    cIdx++;
    if (cIdx > current.length) {
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    cIdx--;
    if (cIdx === 0) {
      deleting = false;
      rIdx = (rIdx + 1) % roles.length;
    }
  }
  typedEl.textContent = current.substring(0, cIdx);
  setTimeout(typeLoop, deleting ? 45 : 90);
}
typeLoop();

// ============ COPY EMAIL ============
const copyEmail = document.getElementById("copyEmail");
const copyHint = document.getElementById("copyHint");
copyEmail.addEventListener("click", () => {
  const email = copyEmail.dataset.email;
  navigator.clipboard.writeText(email).then(() => {
    copyHint.textContent = "Copied!";
    copyEmail.classList.add("copied");
    setTimeout(() => {
      copyHint.textContent = "Click to copy";
      copyEmail.classList.remove("copied");
    }, 1800);
  });
});

// ============ CONTACT FORM -> MAILTO ============
const form = document.getElementById("contactForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = encodeURIComponent(form.name.value.trim());
  const email = encodeURIComponent(form.email.value.trim());
  const message = encodeURIComponent(form.message.value.trim());
  const subject = `Portfolio message from ${name}`;
  const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${message}`;
  window.location.href = `mailto:1426aman@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
});

// ============ FOOTER YEAR ============
document.getElementById("year").textContent = new Date().getFullYear();

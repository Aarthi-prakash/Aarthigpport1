// nav.js — Sticky nav, active link highlight, mobile hamburger

const navbar      = document.getElementById("navbar");
const hamburger   = document.getElementById("hamburger");
const navLinksEl  = document.getElementById("nav-links");
const navAnchors  = document.querySelectorAll(".nav-links a");
const sections    = document.querySelectorAll("section[id]");

// ── Sticky style on scroll ──
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
});

// ── Active nav link highlight via IntersectionObserver ──
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((a) => a.classList.remove("active"));
        const match = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (match) match.classList.add("active");
      }
    });
  },
  { threshold: 0.4 }
);
sections.forEach((s) => navObserver.observe(s));

// ── Mobile hamburger toggle ──
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinksEl.classList.toggle("open");
});

// Close menu when a nav link is clicked
navAnchors.forEach((a) => {
  a.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinksEl.classList.remove("open");
  });
});

// Close menu on outside click
document.addEventListener("click", (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove("open");
    navLinksEl.classList.remove("open");
  }
});

// cursor.js — Custom cursor with trailing ring

const cursor = document.getElementById("cursor");
const trail  = document.getElementById("cursor-trail");

let mouseX = 0, mouseY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  cursor.style.left = mouseX + "px";
  cursor.style.top  = mouseY + "px";

  // Trail follows with slight delay
  setTimeout(() => {
    trail.style.left = mouseX + "px";
    trail.style.top  = mouseY + "px";
  }, 80);
});

// Grow cursor on interactive elements
const interactiveSelectors = "a, button, .project-item, .skill-cell, .exp-card, .cert-item, .contact-link";

document.querySelectorAll(interactiveSelectors).forEach((el) => {
  el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
  el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
});

// Hide cursor when leaving the window
document.addEventListener("mouseleave", () => {
  cursor.style.opacity = "0";
  trail.style.opacity  = "0";
});
document.addEventListener("mouseenter", () => {
  cursor.style.opacity = "1";
  trail.style.opacity  = "1";
});

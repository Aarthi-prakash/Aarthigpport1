// typing.js — Cycling typewriter effect in the hero eyebrow

(function () {
  const roles = [
    "Software Engineer",
    "Java Developer",
    "Backend Developer",
    "CS Student 2026",
    "Problem Solver",
  ];

  const el = document.getElementById("typed-role");
  if (!el) return;

  let roleIndex  = 0;
  let charIndex  = 0;
  let deleting   = false;

  const TYPE_SPEED   = 85;   // ms per character (typing)
  const DELETE_SPEED = 45;   // ms per character (deleting)
  const PAUSE_END    = 2000; // ms pause at end of word
  const PAUSE_START  = 300;  // ms pause before typing next word

  function tick() {
    const currentRole = roles[roleIndex];

    if (!deleting) {
      // Typing forward
      charIndex++;
      el.textContent = currentRole.slice(0, charIndex);

      if (charIndex === currentRole.length) {
        deleting = true;
        setTimeout(tick, PAUSE_END);
        return;
      }
    } else {
      // Deleting
      charIndex--;
      el.textContent = currentRole.slice(0, charIndex);

      if (charIndex === 0) {
        deleting   = false;
        roleIndex  = (roleIndex + 1) % roles.length;
        setTimeout(tick, PAUSE_START);
        return;
      }
    }

    setTimeout(tick, deleting ? DELETE_SPEED : TYPE_SPEED);
  }

  // Start after the hero entrance animation finishes
  setTimeout(tick, 2900);
})();

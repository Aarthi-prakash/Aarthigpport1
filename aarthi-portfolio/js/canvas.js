// canvas.js — Animated particle network background

(function () {
  const canvas = document.getElementById("bg-canvas");
  const ctx    = canvas.getContext("2d");

  let W, H;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  // Particle colours matching CSS accent vars
  const COLORS = ["#7c6af5", "#f5a623", "#3de8a0"];

  // Create particles
  const PARTICLE_COUNT = 110;
  const particles = Array.from({ length: PARTICLE_COUNT }, () => createParticle());

  function createParticle() {
    return {
      x:     Math.random() * window.innerWidth,
      y:     Math.random() * window.innerHeight,
      r:     Math.random() * 1.2 + 0.2,
      vx:    (Math.random() - 0.5) * 0.22,
      vy:    (Math.random() - 0.5) * 0.22,
      alpha: Math.random() * 0.5 + 0.1,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    };
  }

  const CONNECTION_DIST = 100; // pixels

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONNECTION_DIST) {
          ctx.beginPath();
          ctx.strokeStyle = "#7c6af5";
          ctx.globalAlpha = 0.04 * (1 - dist / CONNECTION_DIST);
          ctx.lineWidth   = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function updateParticle(p) {
    p.x += p.vx;
    p.y += p.vy;
    // Bounce off walls
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;
  }

  function drawParticle(p) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle  = p.color;
    ctx.globalAlpha = p.alpha;
    ctx.fill();
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);

    drawConnections();
    particles.forEach((p) => {
      updateParticle(p);
      drawParticle(p);
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }

  loop();
})();

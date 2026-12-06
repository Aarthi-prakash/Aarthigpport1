// loader.js — Page loading animation

(function () {
  const loader = document.getElementById("loader");
  const pctEl  = document.getElementById("loader-pct");

  let count = 0;
  const interval = setInterval(() => {
    count += Math.floor(Math.random() * 8) + 2;
    if (count >= 100) {
      count = 100;
      clearInterval(interval);
    }
    pctEl.textContent = count + "%";
  }, 40);

  function hideLoader() {
    loader.classList.add("hidden");
  }

  window.addEventListener("load", () => setTimeout(hideLoader, 1700));
  setTimeout(hideLoader, 2400); // fallback
})();

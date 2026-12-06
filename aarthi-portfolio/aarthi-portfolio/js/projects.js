// projects.js — Click-to-expand accordion for project bullet points

const projectItems = document.querySelectorAll(".project-item");

projectItems.forEach((item) => {
  item.addEventListener("click", () => {
    const bullets = item.querySelector(".project-bullets");
    const expand  = item.querySelector(".project-expand");
    const isOpen  = bullets.classList.contains("open");

    // Collapse all items first
    projectItems.forEach((other) => {
      other.querySelector(".project-bullets").classList.remove("open");
      other.classList.remove("open");
      const otherExpand = other.querySelector(".project-expand");
      if (otherExpand) otherExpand.textContent = "+";
    });

    // If this item was closed, open it
    if (!isOpen) {
      bullets.classList.add("open");
      item.classList.add("open");
      if (expand) expand.textContent = "−";
    }
  });
});

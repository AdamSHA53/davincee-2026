const guide = document.querySelector("#site-guide");
const guideToggle = guide.querySelector("summary");

guide.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;

  const section = document.getElementById(link.hash.slice(1));
  guide.open = false;
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && guide.open) {
    guide.open = false;
    guideToggle.focus({ preventScroll: true });
  }
});


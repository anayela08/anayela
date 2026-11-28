const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.innerHTML = isOpen ? "CERRAR <span>−</span>" : "MENÚ <span>＋</span>";
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.innerHTML = "MENÚ <span>＋</span>";
  });
});

// Mantener el espacio visual cuando un archivo multimedia todavía no se ha copiado.
document.querySelectorAll('.project-image img, .project-image video').forEach((media) => {
  const fallback = () => {
    media.hidden = true;
    media.parentElement.classList.add('media-missing');
  };
  media.addEventListener('error', fallback);
  if ((media.tagName === 'IMG' && media.complete && media.naturalWidth === 0) ||
      (media.tagName === 'VIDEO' && media.error)) fallback();
});

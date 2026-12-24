const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");

menuButton.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const clanLabels = {
  "화염": "FIRE CLAN",
  "얼음": "ICE CLAN",
  "숲": "FOREST CLAN",
  "바람": "WIND CLAN"
};

document.querySelectorAll(".sigil").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".sigil.active")?.classList.remove("active");
    button.classList.add("active");
    document.getElementById("clanType").textContent = clanLabels[button.dataset.clan];
    document.getElementById("clanName").textContent = button.dataset.name;
    document.getElementById("clanCopy").textContent = button.dataset.copy;
  });
});

const modal = document.getElementById("trailerModal");
document.getElementById("trailerButton").addEventListener("click", () => {
  modal.showModal();
  document.body.classList.add("modal-open");
});
document.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("close", () => document.body.classList.remove("modal-open"));
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

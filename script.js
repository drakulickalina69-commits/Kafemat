const nav = document.querySelector("#nav");
const toggle = document.querySelector(".menu-toggle");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
document.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

const modal = document.querySelector("#reservationModal");
const form = document.querySelector("#reservationForm");
const success = document.querySelector("#successMessage");

function openModal(){
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
}
function closeModal(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow="";
}
document.querySelectorAll("[data-open-reservation]").forEach(b => b.addEventListener("click", openModal));
document.querySelector("[data-close-reservation]").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if(e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if(e.key === "Escape") closeModal(); });

form.addEventListener("submit", e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  localStorage.setItem("kafematReservation", JSON.stringify(data));
  form.hidden = true;
  success.hidden = false;
});

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const category = btn.dataset.filter;
    document.querySelectorAll(".menu-card").forEach(card => {
      card.style.display = card.dataset.category === category ? "grid" : "none";
    });
  });
});
document.querySelector('.filter.active').click();

const dateInput = document.querySelector('input[type="date"]');
const today = new Date();
dateInput.min = today.toISOString().split("T")[0];

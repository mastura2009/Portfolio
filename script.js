// Yil
const year = new Date().getFullYear();
document.getElementById("yr").textContent = year;
document.getElementById("yr2").textContent = year;

// Toshkent vaqti (soat)
const clock = document.getElementById("clock");
const tick = () => {
  clock.textContent = new Date().toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Tashkent" }) + " TAS";
};
tick();
setInterval(tick, 30000);

// Mobil menyu
const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");
const setMenu = (open) => {
  menu.classList.toggle("open", open);
  menuBtn.textContent = open ? "Yopish" : "Menyu";
  menuBtn.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
};
menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// Maxsus kursor
const cursor = document.getElementById("cursor");
let mx = 0, my = 0, cx = 0, cy = 0;
window.addEventListener("mousemove", (e) => {
  mx = e.clientX; my = e.clientY;
  cursor.style.opacity = 1;
});
(function follow() {
  cx += (mx - cx) * 0.18;
  cy += (my - cy) * 0.18;
  cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
  requestAnimationFrame(follow);
})();
document.querySelectorAll("a, button, .work-item, .skill-list li").forEach((el) => {
  el.addEventListener("mouseenter", () => cursor.classList.add("big"));
  el.addEventListener("mouseleave", () => cursor.classList.remove("big"));
});

// Raqamlarni sanash
const countUp = (el) => {
  const to = +el.dataset.to;
  const t0 = performance.now();
  const step = (t) => {
    const p = Math.min((t - t0) / 1500, 1);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

// Scroll paytida paydo bo'lish
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    e.target.querySelectorAll("[data-to]").forEach(countUp);
    io.unobserve(e.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll(".fade").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 90}ms`;
  io.observe(el);
});

// Emailni nusxalash
const toast = document.getElementById("toast");
document.getElementById("copyMail").addEventListener("click", async (e) => {
  e.preventDefault();
  try {
    await navigator.clipboard.writeText("mastura@example.com");
    toast.textContent = "Email nusxalandi ✓";
  } catch {
    toast.textContent = "mastura@example.com";
  }
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
});

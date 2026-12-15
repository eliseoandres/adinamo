const NUM = "5491141681152";
const wa = (t) => `https://wa.me/${NUM}?text=${encodeURIComponent(t)}`;
const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Menú móvil
const btn = document.querySelector("#menu"), nav = document.querySelector("#nav");
btn.addEventListener("click", () => btn.setAttribute("aria-expanded", nav.classList.toggle("abierto")));
nav.addEventListener("click", (e) => { if (e.target.matches("a")) nav.classList.remove("abierto"); });

// Enlaces a WhatsApp con mensaje armado
document.querySelectorAll("[data-wa]").forEach((a) => a.href = wa("Hola ADINAMO, quisiera pedir un presupuesto."));
document.querySelectorAll("[data-frente]").forEach((a) =>
  a.href = wa(`Hola ADINAMO, me interesa el frente de ${a.dataset.frente}. ¿Podemos conversar?`));
document.querySelector("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const quien = f.get("empresa") ? `${f.get("nombre")}, de ${f.get("empresa")}` : f.get("nombre");
  window.open(wa(`Hola ADINAMO, soy ${quien}. Me interesa: ${f.get("frente")}.\n${f.get("mensaje")}`), "_blank", "noopener");
});

// Contadores
function contar(el) {
  const fin = +el.dataset.contar, t0 = performance.now();
  const paso = (t) => {
    const p = Math.min((t - t0) / 1200, 1);
    el.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}

// Aparición al hacer scroll
let io = null;
if (!reducir && "IntersectionObserver" in window) {
  io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.remove("oculto");
    if (e.target.dataset.contar) contar(e.target);
    io.unobserve(e.target);
  }), { threshold: 0.15 });
}
window.observar = (el, demora = 0) => {
  if (!io) return;
  el.classList.add("aparece", "oculto");
  el.style.transitionDelay = demora + "ms";
  io.observe(el);
};
document.querySelectorAll(".aparece").forEach((el) => {
  const i = [...el.parentElement.children].indexOf(el);
  window.observar(el, (i % 3) * 110);
});
document.querySelectorAll("[data-contar]").forEach((el) => {
  if (io) { el.textContent = "0"; io.observe(el); }
});

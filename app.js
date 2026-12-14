// ===== BRAND: every business detail in one place =====
const BRAND = {
  name: "Spez Code",
  phone: "072 269 5475",
  whatsapp: "27722695475",          // international form, no + or spaces
  legal: "Spez Code is a trading name of Spez (Pty) Ltd, Reg. No. 2019/139256/07.",
};

// Colour samples: ?look=b or ?look=c (look A is the default)
const look = new URLSearchParams(location.search).get("look");
if (look) document.documentElement.dataset.look = look;

function waLink(text) {
  return "https://wa.me/" + BRAND.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
}

document.querySelectorAll('[data-brand="phone"]').forEach(el => el.textContent = BRAND.phone);
document.querySelectorAll('[data-brand="phoneLink"]').forEach(el => el.href = "tel:+" + BRAND.whatsapp);
document.querySelectorAll('[data-brand="legal"]').forEach(el => el.textContent = BRAND.legal);
document.querySelectorAll('[data-brand="waLink"]').forEach(el => {
  el.href = waLink("Hi " + BRAND.name + ", I would like to ask about a project.");
  el.target = "_blank"; el.rel = "noopener";
});
document.getElementById("yr").textContent = new Date().getFullYear();

// Fade cards in as they scroll into view
(function () {
  const els = document.querySelectorAll(".svc, .wk, .steps li, .why > div, .mc, .flow li, .who > div, .faq details, .form");
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -40px 0px" });
  els.forEach((el, i) => { el.classList.add("rv"); el.style.transitionDelay = (i % 3) * 80 + "ms"; io.observe(el); });
})();

// The little code window types itself
(function () {
  const pre = document.getElementById("typed");
  if (!pre || new URLSearchParams(location.search).get("still")) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const html = pre.innerHTML, text = pre.textContent;
  let n = 0;
  pre.textContent = ""; pre.classList.add("typing");
  const tick = () => {
    n++;
    pre.textContent = text.slice(0, n);
    if (n < text.length) setTimeout(tick, text[n - 1] === "\n" ? 380 : 45);
    else { pre.innerHTML = html; setTimeout(() => pre.classList.remove("typing"), 2500); }
  };
  setTimeout(tick, 700);
})();

document.getElementById("ask").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = [
    "Hi " + BRAND.name + ",",
    "Name: " + f.get("name"),
    f.get("biz") ? "Business: " + f.get("biz") : "",
    "I need: " + f.get("what"),
    f.get("more") ? "More: " + f.get("more") : "",
  ].filter(Boolean);
  window.open(waLink(lines.join("\n")), "_blank", "noopener");
});

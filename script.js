/* ===== NOIR — edit menu, gallery and reviews data here ===== */
const U = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const MENU = {
  "Starters": [
    { n: "Burrata & Heirloom Tomato", d: "Creamy burrata, tomato confit, basil oil, aged balsamic.", p: 1200, t: ["V", "GF"], i: "1546069901-ba9599a7e63c" },
    { n: "Seared Scallops", d: "Cauliflower purée, brown butter, crisp capers.", p: 1600, t: ["GF"], i: "1476224203421-9ac39bcb3327" },
    { n: "Beetroot Carpaccio", d: "Whipped goat cheese, candied walnut, citrus.", p: 1100, t: ["V", "GF"], i: "1504674900247-0877df9cc836" }
  ],
  "Main Courses": [
    { n: "Truffle Mushroom Risotto", d: "Carnaroli rice, wild mushrooms, parmesan, shaved black truffle.", p: 2400, t: ["V", "GF"], i: "1476224203421-9ac39bcb3327" },
    { n: "Wagyu Beef Tenderloin", d: "Charcoal-seared, bone-marrow jus, smoked potato purée.", p: 4800, t: ["GF"], i: "1544025162-d76694265947" },
    { n: "Herb-Crusted Salmon", d: "Dill crust, fennel salad, lemon beurre blanc.", p: 2800, t: [], i: "1467003909585-2f8a72700288" }
  ],
  "Desserts": [
    { n: "Dark Chocolate Fondant", d: "Molten 70% cocoa centre, vanilla ice cream, sea salt.", p: 1000, t: ["V"], i: "1578985545062-69928b1d9587" },
    { n: "Vanilla Bean Panna Cotta", d: "Madagascar vanilla, macerated berries, almond tuile.", p: 900, t: ["V", "GF"], i: "1551024601-bec78aea704b" },
    { n: "Citrus Tart", d: "Lemon curd, toasted meringue, candied zest.", p: 950, t: ["V"], i: "1482049016688-2d3e1b311543" }
  ],
  "Drinks": [
    { n: "Noir Old Fashioned", d: "Bourbon, smoked demerara, orange bitters.", p: 1100, t: ["VG"], i: "1551024709-8f23befc6f87" },
    { n: "Sommelier’s Pairing", d: "Three glasses chosen to match your courses.", p: 2600, t: ["VG"], i: "1510812431401-41d2bd2722f3" },
    { n: "Elderflower Spritz", d: "Elderflower, sparkling water, cucumber, mint. Alcohol-free.", p: 600, t: ["VG", "GF"], i: "1513558161293-cdaf765ed2fd" }
  ]
};
const GALLERY = [
  { i: "1517248135467-4c7edcad34c4", c: "The dining room", s: "w t" },
  { i: "1544025162-d76694265947", c: "Wagyu tenderloin", s: "" },
  { i: "1556910103-1c02745aae4d", c: "Chef at work", s: "t" },
  { i: "1559329007-40df8a9345d8", c: "Evening atmosphere", s: "w" },
  { i: "1550966871-3ed3cdb5ed0c", c: "Table arrangement", s: "" },
  { i: "1578985545062-69928b1d9587", c: "Chocolate fondant", s: "" }
];
const REVIEWS = [
  { q: "Every course arrived with a quiet confidence. The wagyu is the best thing I have eaten this year.", n: "Aarav M.", e: "Anniversary dinner, tasting menu", r: 5 },
  { q: "Service that notices everything and says very little. We booked the private room and it felt effortless.", n: "Priya & Daniel", e: "Private dining for 12", r: 5 },
  { q: "The panna cotta alone is worth the trip. Warm, unhurried, beautifully plated.", n: "Sofia R.", e: "Date night", r: 4 }
];

/* ===== Helpers ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rupee = n => "₹" + n.toLocaleString("en-IN");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
document.documentElement.classList.add("js");
$("#yr").textContent = new Date().getFullYear();

// Local fallback artwork (images/*.svg) if an online photo fails to load
const fbFor = alt => /room|dining|atmosphere|table|private|romantic|occasion|inside/i.test(alt) ? "room"
  : /chocolate|panna|tart|dessert|fondant/i.test(alt) ? "dessert"
  : /fashioned|spritz|pairing|drink/i.test(alt) ? "drink"
  : /risotto|salad|burrata|beet|carpaccio/i.test(alt) ? "dish2" : "dish";
function fixImg(img) {
  if (img.dataset.fb) return;
  img.dataset.fb = "1"; img.src = `images/${fbFor(img.alt || "")}.svg`;
}
document.addEventListener("error", e => { if (e.target.tagName === "IMG") fixImg(e.target); }, true);
addEventListener("load", () => $$("img").forEach(i => { if (i.complete && !i.naturalWidth) fixImg(i); }));

/* ===== Nav: scroll effect, mobile menu, back-to-top, parallax ===== */
const nav = $("#nav"), burger = $("#burger"), links = $("#links"), topBtn = $("#top"), heroBg = $("#heroBg");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function onScroll() {
  const y = scrollY;
  nav.classList.toggle("solid", y > 60);
  topBtn.classList.toggle("show", y > 700);
  if (!reduce && y < innerHeight * 1.2) heroBg.style.transform = `translateY(${y * 0.15}px)`;
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();
const setMenu = open => {
  links.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.style.overflow = open ? "hidden" : "";
};
burger.addEventListener("click", () => setMenu(!links.classList.contains("open")));
$$("a", links).forEach(a => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
topBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));

/* ===== Scroll reveal ===== */
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .12 });
const observeReveals = () => $$(".reveal:not(.in)").forEach(el => io.observe(el));

/* ===== Menu tabs ===== */
const tabs = $("#tabs"), grid = $("#menuGrid");
Object.keys(MENU).forEach((k, i) => {
  const b = document.createElement("button");
  b.className = "tab"; b.role = "tab"; b.textContent = k;
  b.setAttribute("aria-selected", i === 0);
  b.addEventListener("click", () => showCat(k));
  tabs.appendChild(b);
});
function showCat(k) {
  $$(".tab", tabs).forEach(t => t.setAttribute("aria-selected", t.textContent === k));
  grid.innerHTML = MENU[k].map((m, i) => `
    <article class="dish" style="animation-delay:${i * 90}ms">
      <div class="im"><img src="${U(m.i)}" alt="${esc(m.n)}" loading="lazy"></div>
      <div class="tx"><div class="top"><h3>${esc(m.n)}</h3><span class="pr">${rupee(m.p)}</span></div>
      <p>${esc(m.d)}</p>${m.t.map(t => `<span class="tag" title="${t}">${t}</span>`).join("")}</div>
    </article>`).join("");
}
showCat(Object.keys(MENU)[0]);

/* ===== Gallery + lightbox ===== */
const mosaic = $("#mosaic");
mosaic.innerHTML = GALLERY.map((g, i) => `
  <button class="g ${g.s}" data-i="${i}" aria-label="Open image: ${esc(g.c)}">
    <img src="${U(g.i, 900)}" alt="${esc(g.c)}" loading="lazy"><span>${esc(g.c)}</span>
  </button>`).join("");
const lb = $("#lb"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
let cur = 0, lastFocus = null;
function showLb(i) {
  cur = (i + GALLERY.length) % GALLERY.length;
  lbImg.src = U(GALLERY[cur].i, 1600); lbImg.alt = GALLERY[cur].c; lbCap.textContent = GALLERY[cur].c;
}
function openLb(i) { lastFocus = document.activeElement; lb.hidden = false; document.body.style.overflow = "hidden"; showLb(i); $("#lbX").focus(); }
function closeLb() { lb.hidden = true; document.body.style.overflow = ""; lastFocus && lastFocus.focus(); }
mosaic.addEventListener("click", e => { const b = e.target.closest(".g"); if (b) openLb(+b.dataset.i); });
$("#lbX").addEventListener("click", closeLb);
$("#lbP").addEventListener("click", () => showLb(cur - 1));
$("#lbN").addEventListener("click", () => showLb(cur + 1));
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") showLb(cur - 1);
  if (e.key === "ArrowRight") showLb(cur + 1);
});

/* ===== Testimonial slider ===== */
const slider = $("#slider"), dots = $("#dots");
slider.innerHTML = REVIEWS.map((r, i) => `
  <figure class="slide${i ? "" : " on"}" aria-hidden="${!!i}">
    <div class="stars" aria-label="${r.r} out of 5 stars">${"★".repeat(r.r)}${"☆".repeat(5 - r.r)}</div>
    <blockquote>“${esc(r.q)}”</blockquote><b>${esc(r.n)}</b><small>${esc(r.e)}</small>
  </figure>`).join("");
const slides = $$(".slide", slider);
slides.forEach((_, i) => {
  const d = document.createElement("button");
  d.setAttribute("aria-label", `Show review ${i + 1}`); d.setAttribute("aria-current", i === 0);
  d.addEventListener("click", () => { go(i); restart(); });
  dots.appendChild(d);
});
let si = 0, timer;
function go(i) {
  si = (i + slides.length) % slides.length;
  slides.forEach((s, k) => { s.classList.toggle("on", k === si); s.setAttribute("aria-hidden", k !== si); });
  $$("button", dots).forEach((d, k) => d.setAttribute("aria-current", k === si));
}
const restart = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => go(si + 1), 6000); };
restart();

/* ===== Reservation form ===== */
const form = $("#resvForm"), ok = $("#resvOk"), dateEl = $("#date");
const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
dateEl.min = today.toISOString().split("T")[0];
function setErr(el, msg) {
  const f = el.closest(".f"); f.classList.toggle("bad", !!msg);
  $(".err", f).textContent = msg || ""; el.setAttribute("aria-invalid", !!msg);
}
function validate(el) {
  const v = el.value.trim(); let m = "";
  if (el.id === "name" && v.length < 2) m = "Enter your full name.";
  if (el.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) m = v ? "Enter a valid email address, like name@example.com." : "Enter your email address.";
  if (el.id === "phone" && !/^[+\d][\d\s()-]{7,17}$/.test(v)) m = "Enter a valid phone number (8–15 digits).";
  if (el.id === "date") {
    if (!v) m = "Choose a date.";
    else if (v < dateEl.min) m = "Choose today or a future date.";
  }
  if ((el.id === "time" || el.id === "guests") && !v) m = "Please select an option.";
  setErr(el, m); return !m;
}
const fields = ["name", "email", "phone", "date", "time", "guests"].map(id => $("#" + id));
fields.forEach(el => { el.addEventListener("blur", () => validate(el)); el.addEventListener("input", () => el.closest(".f").classList.contains("bad") && validate(el)); });
form.addEventListener("submit", e => {
  e.preventDefault(); ok.hidden = true;
  const results = fields.map(validate);
  if (results.includes(false)) { fields[results.indexOf(false)].focus(); return; }
  // DEMO ONLY: no data is sent. Connect a backend (fetch to your API) or a booking service here.
  ok.textContent = `Thank you, ${$("#name").value.trim().split(" ")[0]}. Your request for ${$("#guests").value} on ${$("#date").value} at ${$("#time").value} looks good. (Demo: nothing was sent, as this site has no backend.)`;
  ok.hidden = false; form.reset();
});

/* ===== Newsletter ===== */
$("#news").addEventListener("submit", e => {
  e.preventDefault();
  const el = $("#nemail"), msg = $("#nmsg");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim())) { msg.textContent = "Enter a valid email address."; msg.style.color = "#e59a90"; el.focus(); return; }
  msg.style.color = ""; msg.textContent = "Subscribed (demo: not stored)."; el.value = "";
});

observeReveals();

/* ===== Preloader curtain (one-time intro) ===== */
addEventListener("load", () => setTimeout(() => document.body.classList.add("ready"), reduce ? 0 : 900));
setTimeout(() => document.body.classList.add("ready"), 3000);
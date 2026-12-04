// frontend/app.js
// All the code for the main page, in one file. Runs after backend/data.js, model.js and sales.js.
// Parts, in order (search for "PART" to jump):
//   1. site:    shared helpers, the hero, brand strip, How it works, questions
//   2. motion:  theme switch and everything that moves (off when reduced motion is on)
//   3. checker: "Check your phone": dropdowns, form, result card, copy button
//   4. maths:   training both methods step by step, the upload box, the chart helper
//   5. panels:  past sales chart, what the model learned, the error bowl, the hidden-sales test
// The Deep check page has its own file, deep.js.

// ==================== PART 1: site ====================
// Shared helpers, the sales data the whole page uses, the hero, brand strip, How it works and questions.
// Loads after backend/data.js and backend/model.js. The other frontend files use what is defined here.

// =====================================================================
// Helpers
// =====================================================================

const $ = (id) => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// ₹34,592 style (Indian digit grouping).
const inr = (n) => (Number.isFinite(n) ? "₹" + Math.round(n).toLocaleString("en-IN") : "—");
const fmtW = (n) => (Number.isFinite(n) ? (n >= 0 ? "+" : "") + n.toFixed(4) : "—");
const signPct = (p) => (p >= 0 ? "+" : "") + p.toFixed(0) + "%";
const storageLabel = (s) => (s >= 1024 ? "1 TB" : s + " GB");
const ageLabel = (a) => (a === 0 ? "Brand new" : a < 1 ? "6 months" : `${a % 1 ? a.toFixed(1) : a} year${a === 1 ? "" : "s"}`);

// Every nth item, so a chart draws at most `max` dots and stays fast.
const thin = (list, max) => (list.length <= max ? list : list.filter((_, i) => i % Math.ceil(list.length / max) === 0));

// Stop text from a file being read as HTML.
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function featureLabel(f, ds) {
  if (f === "bias") return "Base (intercept)";
  if (f === "age") return "Age, per year";
  if (f === "log2_storage") return "Storage, per 2×";
  if (f.startsWith("brand_")) return `${f.slice(6)} vs ${ds.baseBrand}`;
  if (f.startsWith("cond_")) return `${f.slice(5)} vs ${ds.baseCondition}`;
  if (f === "log_new_price") return "Price when new, ln(₹)";
  if (f === "shop_pays") return "Shop buys vs sells";
  return f;
}

// Each brand has a colour in the charts. Unknown brands are grey.
const BRAND_COLORS = {
  dark: { Apple: "#F9F9F9", Samsung: "#E85002", Google: "#4F9DFF", OnePlus: "#22C55E", Xiaomi: "#F5C542",
    Realme: "#F472B6", Vivo: "#A78BFA", Oppo: "#2DD4BF", Motorola: "#A3E635", Nothing: "#C10801" },
  light: { Apple: "#1D2846", Samsung: "#C2410C", Google: "#2563EB", OnePlus: "#16A34A", Xiaomi: "#B58900",
    Realme: "#DB2777", Vivo: "#7C3AED", Oppo: "#0D9488", Motorola: "#65A30D", Nothing: "#B91C1C" },
};
const brandColor = (b) => BRAND_COLORS[theme()][b] || "var(--dim)";

// Verdict → colour name used in style.css.
const TONE = { "Too low": "bad", Fair: "ok", "Above market": "warn" };

const CHECK_ICON = `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="currentColor" fill-opacity=".14"/><path d="M5 8.2 7.1 10.2 11 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// Counts a big price up to its new value. With reduce motion it just jumps.
function countTo(el, to) {
  const from = Number(el.dataset.value || 0);
  el.dataset.value = to;
  if (calm.matches || from === to) { el.textContent = inr(to); return; }
  cancelAnimationFrame(el._raf);
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min((now - t0) / 700, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = inr(from + (to - from) * eased);
    if (p < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}

// =====================================================================
// Data and model
// =====================================================================

// v2: older saved files (like the messy test file) are dropped, so the real data shows again.
const STORE_KEY = "priceproof.data.v2";
// Riya's phone, the example used across the page.
const DEMO = { model: "Apple iPhone 16", brand: "Apple", ageYears: 2, storageGb: 128, condition: "Good", offerInr: 24000 };
const OTHER = "__other__"; // "Other phone…" in the phone list

// The chosen model's details from the data: brand, age and price when new for the chosen storage.
const phoneOf = (model) => ds.phones.find((p) => p.model === model);
function fillFromPhone(target) {
  const ph = phoneOf(target.model);
  if (!ph) return target;
  const sizes = Object.keys(ph.storages).map(Number);
  if (sizes.length && !sizes.includes(target.storageGb)) {
    target.storageGb = sizes.reduce((a, b) => (Math.abs(b - target.storageGb) < Math.abs(a - target.storageGb) ? b : a));
  }
  target.brand = ph.brand;
  target.ageYears = ph.ageYears;
  target.newPriceInr = ph.storages[target.storageGb];
  return target;
}

// After new data loads, keep the chosen phone if it is still there, or go back to the example.
function syncInput() {
  if (!ds.phones.length) { if (input.model) { delete input.model; delete input.newPriceInr; } return; }
  if (input.model === OTHER) return;
  if (!phoneOf(input.model)) input.model = phoneOf(DEMO.model) ? DEMO.model : ds.phones[0].model;
  fillFromPhone(input);
}

let data;   // { rows, source, skipped, error }
let ds;     // the rows turned into numbers (see buildDataset in model.js)
let normal; // quick fit with the normal equation, for the price checker
let gd;     // quick fit with gradient descent, to double-check it
let hold;   // the "tested on phones it never saw" result
const input = { ...DEMO };

// The default data: real refurbished phone listings from Cashify (backend/sales.js).
function sampleData() {
  const parsed = parseCsv(REAL_SALES_CSV);
  return { rows: parsed.rows, source: `${parsed.rows.length.toLocaleString("en-IN")} real listings`, skipped: [] };
}

// Rebuild the model after the data changes, then redraw every part that uses it.
function setData(next) {
  data = next;
  ds = buildDataset(data.rows);
  normal = fitNormal(ds);
  gd = fitGD(ds);
  hold = holdout(ds);
  syncInput();
  renderHero();
  renderBrands();
  renderChecker();
  renderSteps();
  renderFaq();
  resetTraining();
  renderData();
}

// keep = false for the messy test file: it is only a demo, so it is not saved.
function loadText(text, source, keep = true) {
  const report = parseCsv(text);
  if (report.error) {
    data.error = `${source}: ${report.error}`;
    renderData();
    return;
  }
  const next = { rows: report.rows, source, skipped: report.skipped };
  setData(next);
  if (keep) try { localStorage.setItem(STORE_KEY, JSON.stringify(next)); } catch (e) { /* storage full: still works */ }
}

function savedData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved && Array.isArray(saved.rows) && saved.rows.length > 0) return { ...saved, error: undefined };
  } catch (e) {
    localStorage.removeItem(STORE_KEY);
  }
  return null;
}

// =====================================================================
// Hero and brand strip
// =====================================================================

// The still picture of the checker, priced live for the example phone.
function renderHero() {
  const shot = $("shot");
  if (normal.status !== "ok") { shot.hidden = true; return; }
  shot.hidden = false;
  const demo = fillFromPhone({ ...DEMO });
  const ph = phoneOf(demo.model);
  const e = anchorToQuote(estimate(normal, ds, demo), estimate(normal, ds, { ...demo, condition: "Excellent" }), ph && ph.quotes[demo.storageGb]);
  const v = e.offerVerdict;
  const offer = demo.offerInr;
  $("shot-phone").textContent = phoneOf(demo.model) ? demo.model.replace(/^Apple /, "") : demo.brand;
  $("shot-phone-label").textContent = phoneOf(demo.model) ? "Phone" : "Brand";
  const lo = Math.min(e.lowInr, offer) * 0.9;
  const hi = e.highInr * 1.08;
  const at = (x) => ((x - lo) / (hi - lo)) * 100;

  countTo($("shot-price"), Math.round(e.priceInr));
  $("shot-range").textContent = `Shops usually pay ${inr(e.lowInr)} to ${inr(e.highInr)} for similar phones`;
  $("shot-band").style.left = at(e.lowInr) + "%";
  $("shot-band").style.width = at(e.highInr) - at(e.lowInr) + "%";
  $("shot-offer").style.left = at(offer) + "%";
  $("shot-offer").style.borderColor = `var(--${TONE[v.label]})`;
  $("shot-verdict").textContent = v.label;
  $("shot-verdict").className = "verdict " + TONE[v.label];
  $("shot-diff").textContent = `${inr(offer)} is ${Math.abs(v.diffPct).toFixed(0)}% ${v.diffPct < 0 ? "below" : "above"} the fair price.`;
  $("shot-advice").hidden = v.label !== "Too low";
  $("shot-advice").textContent = `Ask for at least ${inr(e.lowInr)}, or try another shop.`;
  shot.setAttribute("aria-label",
    `Example: ${phoneOf(demo.model) ? demo.model : demo.brand + " phone"}, ${storageLabel(demo.storageGb)}, Good. Offer ${inr(offer)}. Fair price ${inr(e.priceInr)}. ${v.label}.`);
}

// The slow, endless line of brand names. Four copies so it never runs out.
// The three biggest brands. They always land on a white slot, with other brands between them.
const TOP_BRANDS = ["Samsung", "Apple", "Google"];

function renderBrands() {
  const top = TOP_BRANDS.filter((b) => ds.brands.includes(b));
  const rest = ds.brands.filter((b) => !TOP_BRANDS.includes(b));
  const names = [];
  while (top.length || rest.length) {
    if (top.length) names.push(top.shift());
    names.push(...rest.splice(0, 3));
  }
  names.push("and more");
  const item = (b) => `<li>${esc(b)}</li>`;
  const list = (hidden) => `<ul${hidden ? ' aria-hidden="true"' : ""}>${names.map(item).join("")}</ul>`;
  $("brand-track").innerHTML = list(false) + list(true) + list(true) + list(true);
}

// =====================================================================
// How it works + questions
// =====================================================================

function renderSteps() {
  $("step-rows").textContent = data.rows.length;
  $("step-rows-text").textContent = `Real resale listings across ${ds.brands.length} brands.`;
  $("step-err").textContent = hold ? hold.test.mapePct.toFixed(1) + "%" : "Blind";
  $("step-err-unit").textContent = hold ? "average error" : "test";
  $("step-err-text").textContent = hold
    ? `We priced ${hold.testN} listings it had never seen.`
    : "We price sales it has never seen.";
}

function renderFaq() {
  const items = [
    ["Is Fairo free?", "Yes. No sign-up, nothing to pay."],
    ["Does my data leave my device?", "No. Everything runs in your browser."],
    ["How accurate is the price?", hold
      ? `About ${hold.test.mapePct.toFixed(1)}% off on average. Ask for at least the low end of the range.`
      : "Close enough to bargain with. Ask for at least the low end of the range."],
    ["Which phones does it cover?", ds.phones.length
      ? `${ds.phones.length} models from ${ds.brands.join(", ")}. Not in the list? Pick "Other phone…" and type its price when new.`
      : `${ds.brands.join(", ")}. Anything else? Pick "Other brand…".`],
    ["Why find the formula two ways?", "So you can trust it. Two methods, same answer, no fluke."],
    ["Where does the sales data come from?", "Real refurbished phone listings from a large Indian resale store, collected in December 2026. You can load your own in The maths."],
  ];
  const plus = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg>`;
  // Keep which answers are open when this redraws.
  const open = [...document.querySelectorAll("#faq-list details")].map((d) => d.open);
  $("faq-list").innerHTML = items.map(([q, a], i) =>
    `<details${open[i] ? " open" : ""}><summary>${esc(q)}${plus}</summary><p>${esc(a)}</p></details>`).join("");
}

// =====================================================================
// Start: runs once every file has loaded
// =====================================================================
document.addEventListener("DOMContentLoaded", () => {
  updateThemeButton();
  $("theme-toggle").addEventListener("click", toggleTheme);
  splitWords();
  startHero();
  solidNav();
  stackCards();
  watchReveals();
  trackScroll();
  tiltShot();
  pauseOffscreen();
  setupChecker();
  setupMaths();
  setData(savedData() || sampleData());
});

// ==================== PART 2: motion ====================
// Theme switch and everything that moves: word reveals, tilt and stacked cards.
// Everything here is switched off when the computer asks for reduced motion.


const theme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

function toggleTheme() {
  const root = document.documentElement;
  const next = theme() === "dark" ? "light" : "dark";
  root.classList.add("theme-switching");
  root.dataset.theme = next;
  setTimeout(() => root.classList.remove("theme-switching"), 350);
  try { localStorage.setItem("priceproof.theme", next); } catch (e) {}
  updateThemeButton();
  // Canvas and brand colours cannot read CSS variables, so redraw them.
  renderData();
  drawBowl();
}

function updateThemeButton() {
  const next = theme() === "dark" ? "light" : "dark";
  $("theme-toggle").setAttribute("aria-label", `Switch to ${next} mode`);
  $("theme-toggle").title = `Switch to ${next} mode`;
}

// One shared scroll handler. Each effect adds its update here, and they all run at most once per frame.
const scrollJobs = [];
let scrollQueued = false;
function onScroll(fn) {
  scrollJobs.push(fn);
  if (scrollJobs.length > 1) return;
  addEventListener("scroll", () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => { scrollQueued = false; scrollJobs.forEach((job) => job()); });
  }, { passive: true });
}

// The line under the top bar fills as you scroll.
function trackScroll() {
  const bar = $("scroll-bar");
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty("--progress", max > 0 ? scrollY / max : 0);
  };
  onScroll(update);
  addEventListener("resize", update);
  update();
}

// Split headings into words so each word can slide up on its own.
function splitWords() {
  document.querySelectorAll(".rise-words").forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w, i) => `<span class="word"><span style="--d:${(0.07 * i).toFixed(2)}s">${esc(w)}</span></span>`).join(" ");
  });
}

// Things with .reveal or .rise-words animate in the first time they scroll into view.
function watchReveals() {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }),
    { threshold: 0.15 },
  );
  document.querySelectorAll(".reveal, .rise-words:not(.hero-title)").forEach((el) => io.observe(el));
}

// The hero heading rises in word by word as the page opens.
function startHero() {
  document.documentElement.classList.add("ready");
  setTimeout(() => document.querySelector(".hero-title").classList.add("in"), 100);
}

// The top bar is see-through over the dark hero, then turns solid once you scroll.
function solidNav() {
  const nav = document.querySelector(".nav");
  const update = () => nav.classList.toggle("solid", scrollY > 40);
  onScroll(update);
  update();
}

// How it works: each colour card shrinks a little as the next one slides over it.
function stackCards() {
  const cards = [...document.querySelectorAll(".step")];
  const list = cards[0].parentElement;
  const update = () => {
    if (calm.matches || innerWidth < 640) { cards.forEach((c) => (c.style.transform = "")); return; }
    if (!onScreen(list)) return;
    // Read every position first, then change the cards, so the browser lays out the page once.
    const tops = cards.map((c) => c.getBoundingClientRect().top);
    const heights = cards.map((c) => c.offsetHeight);
    cards.forEach((card, i) => {
      if (i === cards.length - 1) return;
      const p = Math.min(Math.max(1 - (tops[i + 1] - tops[i]) / heights[i], 0), 1);
      const value = `scale(${(1 - 0.06 * p).toFixed(3)})`;
      if (card.style.transform !== value) card.style.transform = value;
    });
  };
  onScroll(update);
  addEventListener("resize", update);
  update();
}

// The product shot starts tilted back and lies flat as it scrolls up (a common award-site move).
function tiltShot() {
  const shot = $("shot");
  const update = () => {
    if (calm.matches) return;
    const top = shot.getBoundingClientRect().top;
    if (top > innerHeight + 200 || top < -innerHeight) return;
    // p = 0 while the shot is low on screen, 1 once its top reaches 15% of the screen.
    const p = Math.min(Math.max((innerHeight * 0.95 - top) / (innerHeight * 0.8), 0), 1);
    shot.style.setProperty("--tilt", (16 * (1 - p)).toFixed(2) + "deg");
    shot.style.setProperty("--zoom", (0.94 + 0.06 * p).toFixed(3));
  };
  onScroll(update);
  addEventListener("resize", update);
  update();
}

// Looping animations (hero blobs, brand strip, closing gradient) pause while off screen, so they cost nothing there.
function pauseOffscreen() {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("off", !e.isIntersecting)));
  document.querySelectorAll(".hero, .brands, .cta").forEach((el) => io.observe(el));
}

// Skip expensive work while scrolling only for things that are on screen: shot tilt and stacked cards check this.
function onScreen(el) {
  const r = el.getBoundingClientRect();
  return r.bottom > -200 && r.top < innerHeight + 200;
}

// ==================== PART 3: checker ====================
// "Check your phone": the styled dropdowns, the form, the result card and the copy button.


const CONDITION_HELP = {
  Excellent: "Looks new. No scratches.",
  Good: "Light marks. Everything works.",
  Fair: "Visible wear or small dents.",
};

// With a phone list, "Other phone…" is the way out. Without one (an uploaded file with no models), it is "Other brand…".
const phoneMode = () => ds.phones.length > 0;
const isOther = () => (phoneMode() ? input.model === OTHER : !ds.brands.includes(input.brand));

// A styled dropdown that works like a normal one.
// Keys: arrows, Home, End, Enter, Space, Escape, Tab, and typing a letter jumps to it.
// With search: true, a search box sits at the top and typing filters the list (for the long phone list).
let openPicker = null;

function makePicker({ cell, id, label, options, value, onChange, hint, search }) {
  cell.innerHTML = `
    <label id="${id}-label" for="${id}"></label>
    <span class="pick-value" aria-hidden="true"><span></span>
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m4 6 4 4 4-4"/></svg></span>
    ${hint ? '<span class="hint"></span>' : ""}
    <button type="button" class="pick-btn" id="${id}" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="${id}-label ${id}-value">
      <span id="${id}-value" hidden></span>
    </button>`;
  const btn = cell.querySelector("button");
  const labelEl = cell.querySelector("label");
  const shownValue = cell.querySelector(".pick-value span");
  const valueText = cell.querySelector(`#${id}-value`);
  const hintEl = cell.querySelector(".hint");
  let pop = null;   // the floating box
  let list = null;  // the list inside it
  let box = null;   // the search box, when there is one
  let query = "";
  let active = 0;

  const opts = () => options();
  // Every word typed must appear in the name, so "s25 ultra" finds "Samsung Galaxy S25 Ultra 5G".
  // Names where the typed words are whole words come first, so "realme 5 pro" puts Realme 5 Pro above Realme 9 Pro 5G.
  const shown = () => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return opts();
    const score = (o) => {
      const parts = o.label.toLowerCase().split(/\s+/);
      return words.filter((w) => parts.includes(w)).length * 10 - parts.length;
    };
    return opts()
      .filter((o) => words.every((w) => o.label.toLowerCase().includes(w)))
      .map((o) => [o, score(o)])
      .sort((a, b) => b[1] - a[1])
      .map(([o]) => o);
  };
  const selected = () => Math.max(0, opts().findIndex((o) => o.value === value()));

  function refresh() {
    labelEl.textContent = typeof label === "function" ? label() : label;
    const o = opts()[selected()];
    shownValue.textContent = o ? o.label : "";
    valueText.textContent = o ? o.label : "";
    if (hintEl) hintEl.textContent = hint() || "";
  }

  function drawList() {
    const items = shown();
    const cur = value();
    const owner = box || list;
    if (!items.length) {
      owner.removeAttribute("aria-activedescendant");
      list.innerHTML = `<li class="empty">No phone matches “${esc(query)}”. Try fewer words, or pick Other phone.</li>`;
      return;
    }
    active = Math.min(Math.max(active, 0), items.length - 1);
    owner.setAttribute("aria-activedescendant", `${id}-opt-${active}`);
    list.innerHTML = items.map((o, i) => `
      <li role="option" id="${id}-opt-${i}" aria-selected="${o.value === cur}" class="${i === active ? "active" : ""}" data-i="${i}">
        <span><span class="opt-name">${esc(o.label)}</span>${o.hint ? `<span class="opt-hint">${esc(o.hint)}</span>` : ""}</span>
        ${o.value === cur ? '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg>' : ""}
      </li>`).join("");
    list.querySelector(".active")?.scrollIntoView({ block: "nearest" });
  }

  // Put the box under the field, or above it when there is no room below.
  function place() {
    if (!pop) return;
    const r = btn.getBoundingClientRect();
    const h = pop.offsetHeight;
    const below = r.bottom + h <= innerHeight - 8 || r.top - h < 8;
    const width = Math.min(Math.max(r.width - 16, search ? 320 : 220), innerWidth - 16);
    pop.style.width = width + "px";
    pop.style.left = Math.min(Math.max(8, r.left + 8), innerWidth - width - 8) + "px";
    pop.style.top = (below ? r.bottom - 2 : r.top - h + 2) + "px";
    pop.style.transformOrigin = below ? "top" : "bottom";
  }

  function open() {
    if (openPicker) openPicker.close(false);
    query = "";
    active = selected();
    pop = document.createElement("div");
    pop.className = "pick-list";
    pop.innerHTML = `${search ? `<input class="pick-search" type="search" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="${id}-list" aria-label="Search phones" placeholder="Search, e.g. S25 Ultra" autocomplete="off">` : ""}
      <ul role="listbox" id="${id}-list" tabindex="-1" aria-labelledby="${id}-label"></ul>`;
    document.body.appendChild(pop);
    list = pop.querySelector("ul");
    box = pop.querySelector(".pick-search");
    drawList();
    place();
    (box || list).focus({ preventScroll: true });
    btn.setAttribute("aria-expanded", "true");
    cell.classList.add("open");
    box?.addEventListener("input", () => { query = box.value; active = 0; drawList(); });
    list.addEventListener("pointermove", (e) => {
      const li = e.target.closest("li[data-i]");
      if (li && Number(li.dataset.i) !== active) { active = Number(li.dataset.i); drawList(); }
    });
    list.addEventListener("click", (e) => {
      const li = e.target.closest("li[data-i]");
      if (li) choose(Number(li.dataset.i));
    });
    pop.addEventListener("keydown", onKey);
    addEventListener("scroll", place, true);
    addEventListener("resize", place);
    openPicker = { close };
  }

  function close(focusButton = true) {
    if (!pop) return;
    pop.remove();
    pop = list = box = null;
    removeEventListener("scroll", place, true);
    removeEventListener("resize", place);
    btn.setAttribute("aria-expanded", "false");
    cell.classList.remove("open");
    openPicker = null;
    if (focusButton) btn.focus({ preventScroll: true });
  }

  function choose(i) {
    const o = shown()[i];
    if (!o) return;
    onChange(o.value);
    close();
  }

  function onKey(e) {
    const last = shown().length - 1;
    const keys = {
      ArrowDown: () => (active = Math.min(last, active + 1)),
      ArrowUp: () => (active = Math.max(0, active - 1)),
      Enter: () => choose(active),
      Escape: () => close(),
      Tab: () => close(),
    };
    // In the search box, Space, Home and End type and move the cursor, as in any text box.
    if (!search) Object.assign(keys, { Home: () => (active = 0), End: () => (active = last), " ": () => choose(active) });
    if (keys[e.key]) {
      e.preventDefault();
      keys[e.key]();
      if (list) drawList();
      return;
    }
    // Without search: type a letter to jump to the next option that starts with it.
    if (!search && e.key.length === 1) {
      const k = e.key.toLowerCase();
      const all = shown();
      for (let n = 1; n <= all.length; n++) {
        const i = (active + n) % all.length;
        if (all[i].label.toLowerCase().startsWith(k)) { active = i; drawList(); break; }
      }
    }
  }

  btn.addEventListener("click", () => (pop ? close() : open()));
  btn.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); }
  });
  return { refresh }; // the page calls refresh() once the data is ready
}

// Close an open list when you click somewhere else.
document.addEventListener("pointerdown", (e) => {
  if (openPicker && !e.target.closest(".pick-list, .pick-btn")) openPicker.close(false);
});

let pickers = [];

// The phone list: every model in the data, newest first in each brand, then "Other phone…".
function phoneOptions() {
  return [
    ...ds.phones.map((p) => ({ value: p.model, label: p.model, hint: `Out ${ageLabel(Math.round(p.ageYears * 2) / 2).toLowerCase()}` })),
    { value: OTHER, label: "Other phone…", hint: "Type the brand and its price when new" },
  ];
}

function setupChecker() {
  pickers = [
    makePicker({
      cell: $("cell-brand"), id: "brand", search: true,
      label: () => (phoneMode() ? "Phone" : "Brand"),
      options: () => phoneMode()
        ? phoneOptions()
        : [...ds.brands.map((b) => ({ value: b, label: b })), { value: OTHER, label: "Other brand…" }],
      value: () => (phoneMode() ? input.model : isOther() ? OTHER : input.brand),
      onChange: (v) => {
        if (phoneMode()) {
          input.model = v;
          if (v === OTHER) {
            input.brand = $("brand-name").value.trim() || "Other";
            input.newPriceInr = Number($("new-price").value) || undefined;
          } else {
            fillFromPhone(input);
            $("age").value = input.ageYears;
          }
        } else {
          input.brand = v === OTHER ? "Other" : v;
          if (v === OTHER) $("brand-name").value = "";
        }
        renderChecker();
      },
    }),
    makePicker({
      cell: $("cell-storage"), id: "storage", label: "Storage",
      options: () => {
        const ph = phoneMode() && phoneOf(input.model);
        const sizes = ph ? Object.keys(ph.storages).map(Number).sort((a, b) => a - b) : STORAGE_OPTIONS;
        return sizes.map((s) => ({ value: String(s), label: storageLabel(s) }));
      },
      value: () => String(input.storageGb),
      onChange: (v) => {
        input.storageGb = Number(v);
        if (phoneMode() && phoneOf(input.model)) fillFromPhone(input);
        renderChecker();
      },
    }),
    makePicker({
      cell: $("cell-condition"), id: "condition", label: "Condition",
      options: () => CONDITIONS.map((c) => ({ value: c, label: c, hint: CONDITION_HELP[c] })),
      value: () => input.condition,
      hint: () => CONDITION_HELP[input.condition],
      onChange: (v) => { input.condition = v; renderChecker(); },
    }),
  ];

  $("offer").addEventListener("input", (e) => {
    input.offerInr = e.target.value === "" ? undefined : Math.max(0, Number(e.target.value));
    renderChecker();
  });
  // Typed brand names match the data even in a different case ("samsung" is Samsung).
  $("brand-name").addEventListener("input", (e) => {
    const typed = e.target.value.trim();
    input.brand = ds.brands.find((b) => b.toLowerCase() === typed.toLowerCase()) || typed || "Other";
    renderChecker();
  });
  $("new-price").addEventListener("input", (e) => {
    input.newPriceInr = Number(e.target.value) > 0 ? Number(e.target.value) : undefined;
    renderChecker();
  });
  $("age").addEventListener("input", (e) => {
    input.ageYears = Number(e.target.value);
    renderChecker();
  });
  $("add-offer").addEventListener("click", () => $("offer").focus());
  $("share").addEventListener("click", share);
}

let lastEstimate = null;

function renderChecker() {
  pickers.forEach((p) => p.refresh());
  // "Deep check" in the top bar opens with the phone shown here.
  $("deep-link").href = phoneOf(input.model)
    ? "deep.html?" + new URLSearchParams({ model: input.model, storage: input.storageGb })
    : "deep.html";
  $("cell-brand-name").hidden = !isOther();
  $("cell-new-price").hidden = !(isOther() && ds.hasNew);
  $("age-label").textContent = ageLabel(Math.round(input.ageYears * 10) / 10);
  $("age").setAttribute("aria-valuetext", ageLabel(input.ageYears));
  $("age").style.setProperty("--fill", (input.ageYears / 10) * 100 + "%");

  // Price with the exact method. Gradient descent gives a second opinion.
  const primary = normal.status === "ok" ? normal : gd.status !== "diverged" ? gd : null;
  const second = primary === normal && gd.status !== "diverged" ? gd : null;
  if (!primary) {
    $("price").textContent = "—";
    $("range").textContent = "";
    $("warnings").innerHTML = `<li>There is not enough clean sales data to set a price. Load more sales in The maths.</li>`;
    return;
  }
  // A real shop quote for this exact phone, when the data has one. The price then starts from it.
  const ph = phoneMode() ? phoneOf(input.model) : null;
  const quote = ph ? ph.quotes[input.storageGb] : undefined;
  // The quote is for the phone at its real age, in top condition. Compare at that age, so the age slider still moves the price.
  const top = { ...input, condition: "Excellent", ageYears: ph ? ph.ageYears : input.ageYears };
  // The quote moved to the chosen age: the most a shop would pay for a top-condition phone that old.
  const ceilingOf = (fit) => quote && quote * estimate(fit, ds, { ...top, ageYears: input.ageYears }).priceInr / estimate(fit, ds, top).priceInr;
  const est = anchorToQuote(estimate(primary, ds, input), estimate(primary, ds, top), quote, ceilingOf(primary));
  const est2 = second ? anchorToQuote(estimate(second, ds, input), estimate(second, ds, top), quote, ceilingOf(second)) : null;
  lastEstimate = est;

  countTo($("price"), Math.round(est.priceInr));
  $("range").textContent = `${inr(est.lowInr)} to ${inr(est.highInr)}`;
  $("quote").hidden = !quote;
  if (quote) $("quote").innerHTML = `A large resale store pays up to <b class="num nowrap">${inr(quote)}</b> for this phone in perfect condition today.`;

  // Range bar. Positions are percentages along the bar.
  const offer = input.offerInr || 0;
  const v = offer ? est.offerVerdict : null;
  const tone = v ? TONE[v.label] : null;
  const lo = Math.min(est.lowInr, offer || Infinity) * 0.85;
  const hi = Math.max(est.highInr, offer) * 1.1;
  const at = (x) => ((x - lo) / (hi - lo)) * 100;
  $("band").style.clipPath = `inset(0 ${100 - at(est.highInr)}% 0 ${at(est.lowInr)}% round 999px)`;
  $("mark-price").style.transform = `translateX(${at(est.priceInr)}%)`;
  $("mark-offer").hidden = !offer;
  $("legend-offer").hidden = !offer;
  if (offer) {
    $("mark-offer").style.transform = `translateX(${at(offer)}%)`;
    $("mark-offer").style.color = `var(--${tone})`;
    $("legend-offer").style.color = `var(--${tone})`;
  }
  $("warnings").innerHTML = est.warnings.map((w) => `<li>${esc(w)}</li>`).join("");

  // Verdict panel.
  const box = $("verdict-box");
  if (v) {
    box.dataset.tone = tone;
    $("verdict-yes").hidden = false;
    $("verdict-no").hidden = true;
    $("verdict").textContent = v.label;
    $("verdict").className = "verdict " + tone;
    $("offer-shown").textContent = inr(offer);
    $("diff").textContent = Math.abs(v.diffPct).toFixed(0) + "%";
    $("diff").className = "num " + tone;
    $("dir").textContent = v.diffPct < 0 ? "below" : "above";
    $("advice").textContent =
      v.label === "Too low" ? `Do not accept yet. Ask for at least ${inr(est.lowInr)}. Shops pay about ${inr(est.priceInr)} for similar phones.`
      : v.label === "Fair" ? "This is a fair offer. It is close to what shops pay for similar phones."
      : "Good deal for you. The offer is higher than shops usually pay.";
  } else {
    delete box.dataset.tone;
    $("verdict-yes").hidden = true;
    $("verdict-no").hidden = false;
  }

  // The two checks under the result.
  const agree = est2 && Math.abs(est2.priceInr - est.priceInr) / est.priceInr < 0.005;
  $("check-agree").innerHTML = CHECK_ICON + (
    agree ? `<span>Both methods agree: <b>${inr(est.priceInr)}</b> and <b>${inr(est2.priceInr)}</b></span>`
    : est2 ? `<span>Normal equation <b>${inr(est.priceInr)}</b>, gradient descent <b>${inr(est2.priceInr)}</b></span>`
    : `<span>Priced by the exact method</span>`);
  $("check-test").innerHTML = hold
    ? CHECK_ICON + `<span>Tested on ${hold.testN} listings it never saw: ${hold.test.mapePct.toFixed(1)}% average error</span>`
    : "";
}

// The result as a short list, ready to paste anywhere.
function verdictText(est) {
  const phone = phoneMode() && phoneOf(input.model) ? input.model : input.brand;
  const lines = [
    `Phone: ${phone}, ${storageLabel(input.storageGb)}, ${input.condition}, ${input.ageYears === 0 ? "new" : ageLabel(input.ageYears).toLowerCase() + " old"}`,
    `Fair price: ${inr(est.priceInr)}`,
    `Usual range: ${inr(est.lowInr)} to ${inr(est.highInr)}`,
  ];
  if (est.offerVerdict && input.offerInr) {
    const d = est.offerVerdict.diffPct;
    lines.push(`Offer: ${inr(input.offerInr)}, ${est.offerVerdict.label} (${Math.abs(d).toFixed(0)}% ${d < 0 ? "below" : "above"} fair)`);
  }
  return lines.join("\n");
}

// Copies the result list.
async function share() {
  if (!lastEstimate) return;
  const label = $("share-text");
  try {
    await navigator.clipboard.writeText(verdictText(lastEstimate));
    label.textContent = "Copied";
  } catch (e) {
    label.textContent = "Could not copy";
  }
  setTimeout(() => (label.textContent = "Copy result"), 1800);
}

// ==================== PART 4: maths ====================
// "The maths": training both methods step by step, the upload box, the chart helper and the training panel.
// The other maths panels are in panels.js.


let scale = true;      // feature scaling on or off
let phase = "idle";    // idle, training or done
let tNormal = null;    // normal equation result from the last training run
let tSteps = [];       // gradient descent steps to replay
let tIdx = 0;          // how far the replay has got
let tGd = null;        // gradient descent final result
let tCmp = null;       // comparison of both
let tHold = null;      // holdout result
let tRaf = 0;
let bowlView = null;   // the error bowl window, worked out once per training run

const learnedFit = () => (tNormal && tNormal.status === "ok" ? tNormal : tGd && tGd.status === "ok" ? tGd : null);

function resetTraining() {
  cancelAnimationFrame(tRaf);
  phase = "idle";
  tNormal = tGd = tCmp = tHold = bowlView = null;
  tSteps = [];
  tIdx = 0;
  renderTraining();
  renderLearned();
  renderBowl();
  renderHoldout();
  // If the maths is already on screen, train again straight away with the new data.
  if (mathsOnScreen) setTimeout(train, 300);
}

function train() {
  cancelAnimationFrame(tRaf);
  tNormal = fitNormal(ds);
  tGd = tCmp = tHold = null;

  // Run gradient descent to the end first (a few milliseconds), then replay its steps on a clock.
  // A fixed duration keeps the demo the same speed on any laptop.
  const opts = scale ? DEFAULT_GD : { ...DEFAULT_GD, scale: false, learningRate: UNSCALED_LR, maxEpochs: UNSCALED_EPOCHS };
  const run = gradientDescent(ds, opts);
  tSteps = run.steps.filter((s, k) => k % (scale ? 1 : 2) === 0);
  tIdx = 0;
  phase = "training";
  bowlView = makeBowlView();
  renderLearned();
  renderData();

  // With reduce motion, jump straight to the result.
  const duration = calm.matches ? 1 : scale ? 2200 : 3200;
  const t0 = performance.now();
  const tick = (now) => {
    const p = Math.min((now - t0) / duration, 1);
    tIdx = Math.floor(p * Math.max(tSteps.length - 1, 0));
    if (p >= 1) {
      tGd = run.fit;
      tCmp = compare(tNormal, tGd, ds.featureNames);
      tHold = holdout(ds);
      phase = "done";
      renderTraining();
      renderLearned();
      renderData();
      renderBowl();
      renderHoldout();
      return;
    }
    renderTraining();
    renderBowl();
    tRaf = requestAnimationFrame(tick);
  };
  tRaf = requestAnimationFrame(tick);
}

let mathsOnScreen = false;

function setupMaths() {
  $("train-btn").addEventListener("click", train);
  // Train on its own the first time the maths scrolls into view, so the charts are never empty.
  new IntersectionObserver((entries) => {
    mathsOnScreen = entries[0].isIntersecting;
    if (mathsOnScreen && phase === "idle") train();
  }, { threshold: 0.15 }).observe($("maths"));
  $("scale").addEventListener("click", () => {
    scale = !scale;
    $("scale").setAttribute("aria-checked", String(scale));
    resetTraining();
  });

  // Uploading a file: button, or drag and drop onto the box.
  const MAX_BYTES = 2000000;
  const readFile = (file) => {
    showFileError("");
    if (!/\.(csv|txt)$/i.test(file.name)) return showFileError(`"${file.name}" is not a CSV file.`);
    if (file.size > MAX_BYTES) return showFileError(`"${file.name}" is ${(file.size / 1e6).toFixed(1)} MB. The limit is 2 MB.`);
    const reader = new FileReader();
    reader.onload = () => loadText(String(reader.result || ""), file.name);
    reader.onerror = () => showFileError(`Could not read "${file.name}".`);
    reader.readAsText(file);
  };
  $("upload-btn").addEventListener("click", () => $("file").click());
  $("file").addEventListener("change", (e) => {
    if (e.target.files[0]) readFile(e.target.files[0]);
    e.target.value = "";
  });
  $("messy-btn").addEventListener("click", () => { showFileError(""); loadText(MESSY_CSV, "messy-sales.csv", false); });
  $("reset-btn").addEventListener("click", () => {
    showFileError("");
    localStorage.removeItem(STORE_KEY);
    setData(sampleData());
  });
  const drop = $("drop");
  drop.addEventListener("dragover", (e) => { e.preventDefault(); drop.classList.add("over"); });
  drop.addEventListener("dragleave", () => drop.classList.remove("over"));
  drop.addEventListener("drop", (e) => {
    e.preventDefault();
    drop.classList.remove("over");
    if (e.dataTransfer.files[0]) readFile(e.dataTransfer.files[0]);
  });

  // Charts are drawn to fit their box, so redraw them when the window changes size.
  let timer;
  addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(() => { renderTraining(); renderData(); renderHoldout(); }, 150);
  });
}

function showFileError(msg) {
  $("file-error").hidden = !msg;
  $("file-error").textContent = msg;
}

// ---------- Simple SVG charts ----------

// Round numbers for axis labels, e.g. 0, 10000, 20000.
function niceTicks(min, max, count = 5) {
  const raw = (max - min) / count || 1;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw);
  const ticks = [];
  for (let t = Math.ceil(min / step) * step; t <= max + 1e-9; t += step) ticks.push(t);
  return ticks;
}

// Draws axes and a dashed grid, then whatever `draw` adds. sx and sy turn data values into pixels.
function chart(box, { x: [x0, x1], y: [y0, y1], xTicks, yTicks, fmtX, fmtY, xLabel, left = 46, bottom = 22 }, draw) {
  const W = box.clientWidth;
  const H = box.clientHeight;
  if (!W || !H) return;
  const pad = { l: left, r: 10, t: 8, b: bottom };
  const sx = (v) => pad.l + ((v - x0) / (x1 - x0 || 1)) * (W - pad.l - pad.r);
  const sy = (v) => H - pad.b - ((v - y0) / (y1 - y0 || 1)) * (H - pad.t - pad.b);
  let g = "";
  for (const t of yTicks) {
    g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${sy(t)}" y2="${sy(t)}" style="stroke:var(--line)" stroke-dasharray="2 4"/>`;
    g += `<text x="${pad.l - 6}" y="${sy(t) + 3}" text-anchor="end">${fmtY(t)}</text>`;
  }
  for (const t of xTicks) {
    g += `<line x1="${sx(t)}" x2="${sx(t)}" y1="${pad.t}" y2="${H - pad.b}" style="stroke:var(--line)" stroke-dasharray="2 4"/>`;
    g += `<text x="${sx(t)}" y="${H - pad.b + 14}" text-anchor="middle">${fmtX(t)}</text>`;
  }
  g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${H - pad.b}" y2="${H - pad.b}" style="stroke:var(--line-2)"/>`;
  if (xLabel) g += `<text x="${W - pad.r}" y="${H - pad.b - 5}" text-anchor="end">${xLabel}</text>`;
  box.innerHTML = `<svg width="${W}" height="${H}">${g}${draw(sx, sy, W, H)}</svg>`;
}

const kRupees = (v) => "₹" + Math.round(v / 1000) + "k";

// ---------- Training panel ----------

function renderTraining() {
  const btn = $("train-btn");
  btn.disabled = phase === "training";
  btn.textContent = phase === "training" ? "Training…" : phase === "done" ? "Train again" : "Train both methods";
  $("scale").disabled = phase === "training";

  const live = phase === "training" ? tSteps[tIdx] : null;
  const d = ds.featureNames.length;

  // Method cards
  $("m1-detail").textContent = tNormal ? `${tNormal.ms.toFixed(2)} ms · 1 step` : `Solves a ${d}×${d} system of equations`;
  $("m1-state").innerHTML = methodState(tNormal, null);
  $("m2-detail").textContent = tGd ? `${tGd.epochs.toLocaleString()} steps · ${tGd.ms.toFixed(1)} ms`
    : live ? `step ${live.epoch.toLocaleString()}`
    : `Learning rate ${scale ? "0.3" : String(UNSCALED_LR)} · ${scale ? "scaled" : "raw"} features`;
  $("m2-state").innerHTML = methodState(tGd, live);
  $("m2").classList.toggle("live", !!live);

  renderLoss();
  renderRace(live ? live.weights : tGd ? tGd.weights : null);
  renderAgree();
}

function methodState(fit, live) {
  if (fit && fit.status === "ok") return `fit R² ${fit.r2.toFixed(4)} · error ${inr(fit.rmseInr)}`;
  if (fit) return `<span class="warn">${fit.status === "singular" ? "Cannot solve" : fit.status === "diverged" ? "Diverged" : "Did not finish"}</span>`;
  if (live) return `<span class="c-gd">loss ${live.loss.toExponential(3)}</span>`;
  return "Waiting";
}

// Error per step, on a log scale, with a dashed line at the exact answer's error.
function renderLoss() {
  const box = $("loss-chart");
  const pts = tSteps.slice(0, tIdx + 1).filter((s) => Number.isFinite(s.loss) && s.loss > 0);
  if (!pts.length) { box.innerHTML = '<p class="empty">Press “Train both methods”.</p>'; return; }

  let exactLoss = null;
  if (tNormal && tNormal.status === "ok") {
    exactLoss = ds.X.reduce((s, row, i) => s + (row.reduce((a, v, j) => a + v * tNormal.weights[j], 0) - ds.y[i]) ** 2, 0) / ds.X.length;
  }
  const logs = pts.map((p) => Math.log10(p.loss));
  if (exactLoss) logs.push(Math.log10(exactLoss));
  let lo = Math.min(...logs), hi = Math.max(...logs);
  if (hi - lo < 0.2) { lo -= 0.1; hi += 0.1; }
  const pad = (hi - lo) * 0.05;
  lo -= pad; hi += pad;
  const decades = [];
  for (let k = Math.ceil(lo); k <= Math.floor(hi); k++) decades.push(k);
  const yTicks = decades.length >= 2 ? decades : [lo + pad, hi - pad];
  const lastEpoch = pts[pts.length - 1].epoch;

  // Keep at most 400 points in the line so it stays fast.
  const every = Math.ceil(pts.length / 400);
  const line = pts.filter((_, i) => i % every === 0 || i === pts.length - 1);

  chart(box, {
    x: [1, Math.max(lastEpoch, 2)], y: [lo, hi],
    xTicks: niceTicks(1, Math.max(lastEpoch, 2), 4).filter((t) => t >= 1),
    yTicks, fmtX: (t) => t.toLocaleString(), fmtY: (t) => Math.pow(10, t).toExponential(0),
  }, (sx, sy, W) => {
    let s = "";
    if (exactLoss) {
      const y = sy(Math.log10(exactLoss));
      s += `<line x1="46" x2="${W - 10}" y1="${y}" y2="${y}" style="stroke:var(--exact)" stroke-dasharray="4 4"/>`;
      s += `<text x="${W - 12}" y="${y - 5}" text-anchor="end" style="fill:var(--exact)">exact minimum</text>`;
    }
    const d = line.map((p, i) => `${i ? "L" : "M"}${sx(p.epoch).toFixed(1)},${sy(Math.log10(p.loss)).toFixed(1)}`).join("");
    return s + `<path d="${d}" fill="none" style="stroke:var(--gd)" stroke-width="2"/>`;
  });
}

// Each weight: the exact answer is an orange tick, gradient descent is a sand dot that slides to it.
function renderRace(gdWeights) {
  const n = tNormal && tNormal.status === "ok" ? tNormal.weights : null;
  $("race").innerHTML = ds.featureNames.map((f, j) => {
    const ex = n ? n[j] : null;
    const g = gdWeights ? gdWeights[j] : null;
    const R = Math.max(Math.abs(ex ?? 0), Math.abs(Number.isFinite(g) ? g : 0), 0.05) * 1.25;
    const pos = (v) => Math.min(Math.max(50 + (v / R) * 50, 0), 100) + "%";
    const w = ex ?? g;
    const effect = w === null || !Number.isFinite(w) ? "—"
      : f === "bias" ? fmtW(w).slice(0, 6)
      : (pctEffect(w) >= 0 ? "+" : "") + pctEffect(w).toFixed(1) + "%";
    const tone = w === null ? "var(--dim)" : w < 0 ? "var(--bad)" : "var(--ok)";
    return `<div class="race-row">
      <span title="${esc(f)}">${esc(featureLabel(f, ds))}</span>
      <div class="race-track">
        ${ex !== null ? `<i class="race-exact" style="left:${pos(ex)}"></i>` : ""}
        ${g !== null && Number.isFinite(g) ? `<i class="race-gd" style="left:${pos(g)}"></i>` : ""}
      </div>
      <span style="color:${tone}">${effect}</span>
    </div>`;
  }).join("");
}

function renderAgree() {
  const box = $("agree-box");
  if (!tCmp) { box.hidden = true; return; }
  box.hidden = false;
  box.className = "agree-box " + (tCmp.agree ? "yes" : "no");
  const icon = tCmp.agree
    ? `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="currentColor" fill-opacity=".15" stroke="currentColor" stroke-opacity=".5"/><path d="M5 8.2 7.1 10.2 11 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    : `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="currentColor" fill-opacity=".15" stroke="currentColor" stroke-opacity=".5"/><path d="M8 4.6V8.8M8 11.1V11.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  const scores = tNormal.status === "ok" && tGd.status !== "diverged"
    ? `<span>R² ${tNormal.r2.toFixed(3)} vs ${tGd.r2.toFixed(3)} · typical error ${inr(tNormal.rmseInr)} vs ${inr(tGd.rmseInr)}</span>` : "";
  box.innerHTML = `
    <div class="agree-top"><b>${icon}${tCmp.agree ? "Both methods agree" : "The methods disagree"}</b>
      <span>largest weight gap ${tCmp.maxGap.toExponential(1)}</span>${scores}</div>
    <p>${esc(tCmp.explanation)}</p>
    ${tGd.message ? `<p class="tiny warn">${esc(tGd.message)}</p>` : ""}`;
}

// ==================== PART 5: panels ====================
// The maths panels that show results: past sales chart, what the model learned, the error bowl and the hidden-sales test.

// ---------- Past sales panel ----------

function renderData() {
  if (!ds) return;
  $("data-count").innerHTML = `${data.rows.length} rows` + (data.skipped.length ? ` <span class="warn">· ${data.skipped.length} skipped</span>` : "");

  if (data.error) showFileError(`${data.error} Kept the previous data.`);
  const sk = $("skipped");
  sk.hidden = !data.skipped.length;
  sk.innerHTML = data.skipped.length
    ? `<p>${data.skipped.length} row${data.skipped.length > 1 ? "s" : ""} skipped. The model trains on the ${data.rows.length} clean rows.</p>
       <ul>${data.skipped.map((s) => `<li><span>line ${s.line}</span><span>${esc(s.reason)}</span></li>`).join("")}</ul>`
    : "";

  // Group sales by brand so each brand gets its own colour.
  const byBrand = {};
  for (const r of data.rows) (byBrand[r.brand] ||= []).push(r);

  // After training: the learned price curve for the base brand, 128 GB, Good condition.
  const fit = learnedFit();
  let curve = null;
  if (fit) {
    const cond = ds.conditions.includes("Good") ? "Good" : ds.baseCondition;
    const [a0, a1] = ds.ranges.ageYears;
    curve = Array.from({ length: 25 }, (_, i) => {
      const age = a0 + ((a1 - a0) * i) / 24;
      return { age, price: estimate(fit, ds, { brand: ds.baseBrand, ageYears: age, storageGb: 128, condition: cond }).priceInr };
    });
  }

  const maxAge = Math.max(...data.rows.map((r) => r.ageYears), 1);
  const maxPrice = Math.max(...data.rows.map((r) => r.priceInr));
  const yTicks = niceTicks(0, maxPrice, 4);
  const yMax = Math.max(yTicks[yTicks.length - 1], maxPrice);
  chart($("scatter"), {
    x: [0, maxAge], y: [0, yMax],
    xTicks: niceTicks(0, maxAge, 5), yTicks, fmtX: (t) => t, fmtY: kRupees, xLabel: "age (years)",
  }, (sx, sy) => {
    let s = "";
    for (const [brand, rows] of Object.entries(byBrand)) {
      const c = brandColor(brand);
      for (const r of thin(rows, Math.ceil((900 * rows.length) / data.rows.length))) {
        s += `<circle cx="${sx(r.ageYears).toFixed(1)}" cy="${sy(r.priceInr).toFixed(1)}" r="2.5" style="fill:${c}" fill-opacity=".75"><title>${esc(brand)}, ${r.ageYears} years, ${inr(r.priceInr)}</title></circle>`;
      }
    }
    if (curve) {
      const d = curve.map((p, i) => `${i ? "L" : "M"}${sx(p.age).toFixed(1)},${sy(p.price).toFixed(1)}`).join("");
      s += `<path d="${d}" fill="none" style="stroke:var(--exact)" stroke-width="2"/>`;
    }
    return s;
  });

  $("scatter-legend").innerHTML =
    Object.entries(byBrand).map(([b, rows]) => `<span><i style="background:${brandColor(b)}"></i>${esc(b)} <span class="num dim">${rows.length}</span></span>`).join("") +
    (curve ? `<span class="curve"><i></i>learned curve, ${esc(ds.baseBrand)} 128 GB</span>` : "");
}

// ---------- What the model learned ----------

function renderLearned() {
  const box = $("learned");
  const fit = learnedFit();
  if (!fit) { box.innerHTML = '<p class="dim">After training, the formula appears here in plain words.</p>'; return; }
  const w = (name) => fit.weights[ds.featureNames.indexOf(name)];
  // With a price when new in the data, the example phone is a typical one from the data.
  const newRef = ds.hasNew ? ds.medianNewPrice : null;
  const base = Math.exp(w("bias") + w("log2_storage") * Math.log2(128) + (ds.hasNew ? w("log_new_price") * Math.log(newRef) : 0) + (ds.hasKind ? w("shop_pays") : 0));
  const row = (label, p) => `<li><span>${esc(label)}</span><span class="${p < 0 ? "bad" : "ok"}">${signPct(p)}</span></li>`;
  const brands = ds.featureNames.filter((f) => f.startsWith("brand_"));
  const conds = ds.featureNames.filter((f) => f.startsWith("cond_"));
  const formula = fit.weights.map((v, j) =>
    `${j ? (v < 0 ? " − " : " + ") : ""}${Math.abs(v).toFixed(3)}${j ? "·" + ds.featureNames[j] : ""}`).join("");

  box.innerHTML = `
    <p class="mute small-text">A new ${esc(ds.baseBrand)} phone, 128 GB, ${ds.baseCondition.toLowerCase()} condition${ds.hasNew ? `, that cost ${inr(newRef)} new` : ""}, ${ds.hasKind ? "sells to a shop for" : "is worth"} about
      <b class="ink">${inr(base)}</b>. Each change below multiplies that price.</p>
    <ul class="learned-list">
      ${row("Each year of age", pctEffect(w("age")))}
      ${row("Each doubling of storage", pctEffect(w("log2_storage")))}
      ${ds.hasNew ? row("Each 10% higher price when new", pctEffect(w("log_new_price") * Math.log(1.1))) : ""}
      ${brands.map((b) => row(`${b.slice(6)} instead of ${ds.baseBrand}`, pctEffect(w(b)))).join("")}
      ${conds.map((c) => row(`${c.slice(5)} instead of ${ds.baseCondition}`, pctEffect(w(c)))).join("")}
      ${ds.hasKind ? row("Shop buys it, vs shop sells it refurbished", pctEffect(w("shop_pays"))) : ""}
    </ul>
    <p class="formula-line">ln(price) = ${esc(formula)}</p>`;
}

// ---------- Error bowl ----------

const BW = 640, BH = 400;
const I = 1; // the age weight
const J = 2; // the log2(storage) weight

// Colours from lowest error to highest, for each theme.
const BOWL_COLORS = {
  dark: [[241, 96, 1], [193, 8, 1], [51, 51, 51], [0, 0, 0]],
  light: [[29, 40, 70], [148, 148, 146], [243, 244, 245]],
};

function mix(t, stops) {
  const x = Math.min(Math.max(t, 0), 1) * (stops.length - 1);
  const k = Math.min(Math.floor(x), stops.length - 2);
  const f = x - k;
  return stops[k].map((v, m) => Math.round(v + (stops[k + 1][m] - v) * f));
}

// The window: fit the whole descent path plus the lowest point, with some space around it.
function makeBowlView() {
  if (!tNormal || tNormal.status !== "ok") return null;
  const w = tNormal.weights;
  const ax = [w[I], 0, ...tSteps.map((s) => s.weights[I])].filter(Number.isFinite);
  const ay = [w[J], 0, ...tSteps.map((s) => s.weights[J])].filter(Number.isFinite);
  const pad = (lo, hi) => { const span = Math.max(hi - lo, 0.2); return [lo - span * 0.18, hi + span * 0.18]; };
  const xr = pad(Math.min(...ax), Math.max(...ax));
  const yr = pad(Math.min(...ay), Math.max(...ay));
  return { xr, yr, slice: lossSlice(ds, w, I, J, xr, yr) };
}

// Paint the coloured surface onto the canvas (only when it changes).
function drawBowl() {
  const canvas = document.querySelector("#bowl canvas");
  if (!canvas || !bowlView) return;
  const { slice } = bowlView;
  const nx = slice.xs.length, ny = slice.ys.length;
  canvas.width = nx;
  canvas.height = ny;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(nx, ny);
  const lo = Math.log(slice.min), hi = Math.log(slice.max);
  for (let r = 0; r < ny; r++) {
    for (let c = 0; c < nx; c++) {
      const t = Math.floor(((Math.log(slice.z[r][c]) - lo) / (hi - lo)) * 16) / 16; // 16 bands, like a contour map
      const [R, G, B] = mix(Math.sqrt(t), BOWL_COLORS[theme()]);
      const p = ((ny - 1 - r) * nx + c) * 4; // flip so a higher weight is higher up
      img.data[p] = R; img.data[p + 1] = G; img.data[p + 2] = B; img.data[p + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

function renderBowl() {
  const box = $("bowl");
  $("bowl-note").textContent = !tSteps.length
    ? "The surface is a bowl because the error is a squared (quadratic) function of the weights. A bowl has exactly one bottom."
    : scale ? "With scaling, gradient descent sees a round bowl, so each step points almost straight at the bottom."
    : "Without scaling, gradient descent sees a long, narrow valley. Steps bounce between its walls and crawl along the floor, so it stops short.";

  if (!bowlView) { box.innerHTML = '<p class="empty">Train the model to draw the bowl.</p>'; return; }
  if (!box.querySelector("canvas")) {
    box.innerHTML = `<canvas></canvas><svg viewBox="0 0 ${BW} ${BH}" preserveAspectRatio="none" aria-label="Gradient descent path on the error surface"></svg>
      <span class="axis" style="right:8px;bottom:6px">age weight →</span>
      <span class="axis" style="left:8px;top:6px">↑ storage weight</span>
      <span class="axis" style="left:8px;bottom:6px">○ start (all weights 0)</span>`;
    drawBowl();
  }

  const { xr, yr } = bowlView;
  const sx = (v) => ((v - xr[0]) / (xr[1] - xr[0])) * BW;
  const sy = (v) => BH - ((v - yr[0]) / (yr[1] - yr[0])) * BH;
  // Gradient descent starts with every weight at 0.
  const shown = [{ weights: tNormal.weights.map(() => 0) }, ...tSteps.slice(0, tIdx + 1)]
    .filter((s) => Number.isFinite(s.weights[I]) && Number.isFinite(s.weights[J]));
  const path = shown.map((s, k) => `${k ? "L" : "M"}${sx(s.weights[I]).toFixed(1)},${sy(s.weights[J]).toFixed(1)}`).join("");
  const cur = shown[shown.length - 1];
  const ex = tNormal.weights;

  box.querySelector("svg").innerHTML = `
    <line x1="${sx(0)}" x2="${sx(0)}" y1="0" y2="${BH}" style="stroke:var(--ink)" stroke-opacity=".08"/>
    <line x1="0" x2="${BW}" y1="${sy(0)}" y2="${sy(0)}" style="stroke:var(--ink)" stroke-opacity=".08"/>
    <path d="${path}" fill="none" style="stroke:var(--gd)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${sx(0)}" cy="${sy(0)}" r="6" style="fill:var(--panel);stroke:var(--gd)" stroke-width="2.5"/>
    <g transform="translate(${sx(ex[I])},${sy(ex[J])})">
      <circle r="16" fill="none" style="stroke:var(--ink)" stroke-opacity=".85" stroke-width="1.5"/>
      <path d="M-9 0H9M0 -9V9" style="stroke:var(--ink)" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <circle cx="${sx(cur.weights[I])}" cy="${sy(cur.weights[J])}" r="9" style="fill:var(--gd);stroke:var(--ink)" stroke-width="2"/>`;
}

// ---------- Holdout test panel ----------

function renderHoldout() {
  const box = $("holdout");
  if (phase !== "done") { box.innerHTML = '<p class="tiny">Train the model to run this test.</p>'; return; }
  if (!tHold) { box.innerHTML = '<p class="tiny warn">Not enough clean rows for a fair test (needs 20 or more).</p>'; return; }
  const h = tHold;
  box.innerHTML = `
    <div class="stats">
      <div class="stat"><p>Average error</p><p class="ok">${h.test.mapePct.toFixed(1)}%</p></div>
      <div class="stat"><p>R² on hidden</p><p>${h.test.r2.toFixed(3)}</p></div>
      <div class="stat"><p>Typical error</p><p>${inr(h.test.rmseInr)}</p></div>
    </div>
    <p class="tiny" style="margin-top:8px">learned from ${h.trainN} · tested on ${h.testN} · R² on seen data ${h.train.r2.toFixed(3)}</p>
    <div class="chart-box" id="holdout-chart"></div>
    <p class="tiny">Each dot is a hidden phone. Dots on the dashed line were priced exactly right.</p>`;

  const max = Math.max(...h.points.flatMap((p) => [p.actual, p.predicted])) * 1.05;
  const ticks = niceTicks(0, max, 4);
  chart($("holdout-chart"), {
    x: [0, max], y: [0, max], xTicks: ticks, yTicks: ticks, fmtX: kRupees, fmtY: kRupees, xLabel: "real price",
  }, (sx, sy) => {
    let s = `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(max)}" y2="${sy(max)}" style="stroke:var(--exact)" stroke-dasharray="4 4"/>`;
    s += `<text x="${sx(0) + 6}" y="${sy(max) + 12}" style="fill:var(--exact)">perfect</text>`;
    for (const p of thin(h.points, 500)) {
      s += `<circle cx="${sx(p.actual).toFixed(1)}" cy="${sy(p.predicted).toFixed(1)}" r="3" style="fill:var(--gd)" fill-opacity=".85"><title>real ${inr(p.actual)}, predicted ${inr(p.predicted)}</title></circle>`;
    }
    return s;
  });
}

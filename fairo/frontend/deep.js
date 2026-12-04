// frontend/deep.js
// The Deep check page: pick a phone, answer questions, get a closer price.
// The starting price comes from the trained model (top condition, what a shop pays).
// Each problem then takes a fixed share off. The shares below are rules of thumb, not learned from data.

const $ = (id) => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const storageLabel = (s) => (s >= 1024 ? s / 1024 + " TB" : s + " GB");

// ---------- Rules: how much each answer changes the price ----------
// cut = share taken off (0.2 = 20% less). add = share added.

const YES_NO = [
  { id: "calls", q: "Can you make and receive calls?", hint: "Check the phone has network and both people can hear.", cutIfNo: 0.3 },
  { id: "touch", q: "Does the touch screen work everywhere?", hint: "Swipe across the whole screen. No dead areas.", cutIfNo: 0.35 },
  { id: "screen", q: "Is the screen original?", hint: "Say Yes if it was never changed, or changed at an authorised service centre.", cutIfNo: 0.15 },
];

const ICON = {
  screen: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="m10 9 3-3M10 14l5-5"/>',
  lines: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M12.5 2.5v19"/>',
  body: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M4 8h2M4 12h2M18 15h2"/>',
  back: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><circle cx="10" cy="6.5" r="1.3"/><path d="m11 12 4 4M15 12l-4 4"/>',
  camera: '<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M9 7l1.5-2.5h3L15 7"/>',
  button: '<path d="M10 3v18"/><rect x="11.5" y="6" width="3" height="5" rx="1.5"/>',
  finger: '<path d="M8 13c0-3 1.5-5.5 4-5.5s4 2.5 4 5.5M10 13c0-2 .7-3.5 2-3.5s2 1.5 2 3.5v2M12 12v6M6 11c.5-4 3-7 6-7s5.5 3 6 7"/>',
  wifi: '<path d="M3 9a13 13 0 0 1 18 0M6 12.5a8.5 8.5 0 0 1 12 0M9 16a4 4 0 0 1 6 0"/><circle cx="12" cy="19" r="1"/>',
  speaker: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>',
  port: '<rect x="5" y="9" width="14" height="6" rx="3"/><path d="M9 12h6"/>',
  face: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><circle cx="9.5" cy="10" r=".8"/><circle cx="14.5" cy="10" r=".8"/><path d="M9.5 15a3.5 3.5 0 0 0 5 0"/>',
  battery: '<rect x="3" y="7.5" width="16" height="9" rx="2"/><path d="M21 11v2M6 10.5v3"/>',
  box: '<path d="M3 8l9-4 9 4-9 4zM3 8v8l9 4 9-4V8M12 12v8"/>',
  bill: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  charger: '<path d="M9 3v5M15 3v5M7 8h10v4a5 5 0 0 1-10 0zM12 17v4"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
};

const SCREEN_BODY = [
  { id: "cracked", label: "Broken or scratched screen", icon: "screen", cut: 0.3 },
  { id: "deadspot", label: "Dead spot, lines or patches on screen", icon: "lines", cut: 0.25 },
  { id: "dent", label: "Scratch or dent on the body", icon: "body", cut: 0.08 },
  { id: "panel", label: "Back panel broken or missing", icon: "back", cut: 0.12 },
];

const FAULTS = [
  { id: "frontcam", label: "Front camera not working", icon: "camera", cut: 0.08 },
  { id: "backcam", label: "Back camera not working", icon: "camera", cut: 0.15 },
  { id: "volume", label: "Volume button not working", icon: "button", cut: 0.03 },
  { id: "power", label: "Power button not working", icon: "button", cut: 0.05 },
  { id: "finger", label: "Fingerprint not working", icon: "finger", cut: 0.06 },
  { id: "face", label: "Face unlock not working", icon: "face", cut: 0.06 },
  { id: "wifi", label: "WiFi not working", icon: "wifi", cut: 0.08 },
  { id: "speaker", label: "Speaker faulty", icon: "speaker", cut: 0.06 },
  { id: "earpiece", label: "Earpiece or mic not working", icon: "speaker", cut: 0.06 },
  { id: "charging", label: "Charging port not working", icon: "port", cut: 0.1 },
  { id: "glass", label: "Camera glass broken", icon: "camera", cut: 0.05 },
  { id: "battery", label: "Battery health below 80%", icon: "battery", cut: 0.08 },
];

const EXTRAS = [
  { id: "box", label: "Original box with same IMEI", icon: "box", add: 0.02 },
  { id: "charger", label: "Original charger", icon: "charger", add: 0.01 },
  { id: "billcopy", label: "Purchase bill", icon: "bill", add: 0.02 },
  { id: "warranty", label: "Still under brand warranty", icon: "shield", add: 0.04 },
];

const STEPS = ["Phone", "Basics", "Screen and body", "Problems", "Extras", "Your price"];

// ---------- Data and model (same as the main page) ----------

const ds = buildDataset(parseCsv(REAL_SALES_CSV).rows);
const fit = fitNormal(ds);

const state = {
  step: 0,
  model: null,
  storage: null,
  query: "",
  yesNo: {},          // id -> true (yes) or false (no)
  picked: new Set(),  // ids of problems and extras
  offer: "",
};

const phone = () => ds.phones.find((p) => p.model === state.model);

// Top-condition price for the chosen phone. A real shop quote when the data has one, else the model.
// The range keeps the model's spread around that price.
function basePrice() {
  const ph = phone();
  if (!ph || !state.storage) return null;
  const e = estimate(fit, ds, {
    brand: ph.brand, ageYears: ph.ageYears, storageGb: state.storage,
    condition: "Excellent", newPriceInr: ph.storages[state.storage],
  });
  const quote = ph.quotes[state.storage];
  return quote ? anchorToQuote(e, e, quote) : { ...e, fromQuote: false };
}

// Every answer that changes the price, in order, with its share.
function effects() {
  const list = [];
  for (const q of YES_NO) if (state.yesNo[q.id] === false) list.push({ label: q.q.replace("?", "") + ": No", pct: -q.cutIfNo });
  for (const t of [...SCREEN_BODY, ...FAULTS]) if (state.picked.has(t.id)) list.push({ label: t.label, pct: -t.cut });
  for (const t of EXTRAS) if (state.picked.has(t.id)) list.push({ label: t.label, pct: t.add });
  return list;
}

// Shares multiply: two 10% cuts leave 81%, not 80%. Never below 10% of the start price.
function factor() {
  return Math.max(effects().reduce((m, e) => m * (1 + e.pct), 1), 0.1);
}

// ---------- Drawing each step ----------

const pick = (attrs, inner, pressed) =>
  `<button type="button" class="pick" aria-pressed="${pressed ? "true" : "false"}" ${attrs}>${inner}</button>`;
const svg = (name) =>
  `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;
const pctText = (p) => (p > 0 ? "+" : "−") + Math.round(Math.abs(p) * 100) + "%";

function tiles(list, kind) {
  return `<div class="tiles">${list.map((t) =>
    pick(`data-tile="${t.id}"`, `${svg(t.icon)}<span>${esc(t.label)}</span><span class="cut">${pctText(kind === "add" ? t.add : -t.cut)}</span>`, state.picked.has(t.id))
      .replace('class="pick"', 'class="pick tile"')).join("")}</div>`;
}

function phoneStep() {
  const words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = words.length
    ? ds.phones.filter((p) => words.every((w) => p.model.toLowerCase().includes(w)))
      .map((p) => [p, words.filter((w) => p.model.toLowerCase().split(/\s+/).includes(w)).length * 10 - p.model.split(/\s+/).length])
      .sort((a, b) => b[1] - a[1]).slice(0, 6).map(([p]) => p)
    : phone() ? [phone()] : [];
  const ph = phone();
  const sizes = ph ? Object.keys(ph.storages).map(Number).sort((a, b) => a - b) : [];
  return `
    <h2>Which phone is it?</h2>
    <p>Search by name, for example "s24 fe" or "iphone 13".</p>
    <div class="search-box">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input class="search" id="search" type="search" placeholder="Search ${ds.phones.length.toLocaleString("en-IN")} phones" value="${esc(state.query)}" autocomplete="off" aria-label="Search phones">
    </div>
    ${!words.length && ph ? '<p class="tiny results-label">Picked</p>' : ""}
    <ul class="results">${found.map((p) => `<li>${pick(`data-model="${esc(p.model)}"`, `<span>${esc(p.model)}</span><small>Launched ${p.ageYears < 1 ? Math.round(p.ageYears * 12) + " months" : p.ageYears + " years"} ago</small>`, p.model === state.model)}</li>`).join("")}
      ${words.length && !found.length ? '<li class="mute">No phone matches. Try fewer words.</li>' : ""}</ul>
    ${ph ? `<div class="q"><h3>Storage of your ${esc(ph.model)}</h3><div class="sizes">${sizes.map((s) =>
      pick(`data-size="${s}"`, storageLabel(s), s === state.storage)).join("")}</div></div>` : ""}`;
}

function basicsStep() {
  return `<h2>Tell us about your phone</h2><p>Answer all three.</p>
    ${YES_NO.map((q) => `<div class="q"><h3>${esc(q.q)}</h3><p>${esc(q.hint)}</p><div class="yn">
      ${pick(`data-yn="${q.id}" data-v="1"`, '<span class="dot"></span>Yes', state.yesNo[q.id] === true)}
      ${pick(`data-yn="${q.id}" data-v="0"`, '<span class="dot"></span>No', state.yesNo[q.id] === false)}
    </div></div>`).join("")}`;
}

function resultStep() {
  const b = basePrice();
  const f = factor();
  const price = b.priceInr * f;
  const offer = Number(String(state.offer).replace(/[^\d]/g, ""));
  let verdict = "";
  if (offer > 0) {
    const d = (offer - price) / price;
    verdict = d < -0.1 ? `<p class="verdict-line bad">Too low: ${Math.round(-d * 100)}% below this price. Ask for at least ${inr(b.lowInr * f)}.</p>`
      : d > 0.1 ? `<p class="verdict-line warn">Above this price by ${Math.round(d * 100)}%. A good offer for you.</p>`
      : `<p class="verdict-line ok">Fair: within 10% of this price.</p>`;
  }
  const rows = effects();
  return `
    <h2>Your estimated price</h2>
    <p>What a shop should pay for your ${esc(state.model)}, ${storageLabel(state.storage)}.</p>
    <p class="big-price num">${inr(price)}</p>
    <p class="range-line">Shops usually pay ${inr(b.lowInr * f)} to ${inr(b.highInr * f)} for a phone like this.</p>
    <ul class="breakdown">
      <li><span>${b.fromQuote ? "Start: a large store's top quote for this phone" : "Start: top condition, from the model"}</span><span class="num">${inr(b.priceInr)}</span></li>
      ${rows.map((e) => `<li><span>${esc(e.label)}</span><span class="num ${e.pct < 0 ? "bad" : "ok"}">${pctText(e.pct)}</span></li>`).join("")}
      ${rows.length ? "" : '<li><span class="mute">No problems. Nothing taken off.</span><span></span></li>'}
    </ul>
    <div class="offer-row">
      <label for="offer" class="label">Offer you got (optional)</label>
      <input id="offer" inputmode="numeric" placeholder="₹ 24000" value="${esc(state.offer)}">
      <button type="button" class="btn-mini line" id="copy">Copy result</button>
    </div>
    <div id="verdict">${verdict}</div>
    <p class="tiny rule-note">The start price is ${b.fromQuote ? "a real quote from a large resale store" : "learned from real resale data"}. The share taken off for each problem is a fixed rule of thumb.</p>`;
}

function drawStep() {
  const s = state.step;
  $("step").innerHTML =
    s === 0 ? phoneStep()
    : s === 1 ? basicsStep()
    : s === 2 ? `<h2>Screen and body</h2><p>Pick everything that applies. Skip if none.</p>${tiles(SCREEN_BODY, "cut")}`
    : s === 3 ? `<h2>Does anything not work?</h2><p>Pick everything that applies. Skip if all works.</p>${tiles(FAULTS, "cut")}`
    : s === 4 ? `<h2>What comes with it?</h2><p>Extras add a little to the price.</p>${tiles(EXTRAS, "add")}`
    : resultStep();

  $("steps-bar").innerHTML = STEPS.map((name, i) =>
    `<li class="${i < s ? "done" : i === s ? "now" : ""}"${i === s ? ' aria-current="step"' : ""}><i></i><span>${name}</span></li>`).join("");
  $("back").style.visibility = s === 0 ? "hidden" : "visible";
  $("next").hidden = s === STEPS.length - 1;
  $("next").textContent = s === STEPS.length - 2 ? "See my price" : "Continue";
  $("next").disabled = !canGo();
  drawSide();
}

function canGo() {
  if (state.step === 0) return Boolean(phone() && state.storage);
  if (state.step === 1) return YES_NO.every((q) => state.yesNo[q.id] !== undefined);
  return true;
}

// The answers panel on the right, with the price so far.
function drawSide() {
  const b = basePrice();
  $("side-phone").textContent = state.model ? `${state.model}${state.storage ? ", " + storageLabel(state.storage) : ""}` : "Not picked yet";
  $("side-price").textContent = b ? inr(b.priceInr * factor()) : "";
  $("side-price-note").textContent = b ? "Price so far" : "";
  $("side-list").innerHTML = effects().map((e) =>
    `<li><span>${esc(e.label)}</span><b class="num${e.pct > 0 ? " ok" : ""}">${pctText(e.pct)}</b></li>`).join("");
}

function resultText() {
  const b = basePrice();
  const f = factor();
  const lines = [
    `Phone: ${state.model}, ${storageLabel(state.storage)}`,
    `Estimated price: ${inr(b.priceInr * f)}`,
    `Usual range: ${inr(b.lowInr * f)} to ${inr(b.highInr * f)}`,
    ...effects().map((e) => `${e.label}: ${pctText(e.pct)}`),
  ];
  const offer = Number(String(state.offer).replace(/[^\d]/g, ""));
  if (offer > 0) lines.push(`Offer: ${inr(offer)}`);
  return lines.join("\n");
}

// ---------- Clicks and typing ----------

function go(to) {
  state.step = Math.max(0, Math.min(STEPS.length - 1, to));
  drawStep();
  window.scrollTo({ top: 0, behavior: calm.matches ? "auto" : "smooth" });
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.id === "next" && canGo()) return go(state.step + 1);
  if (b.id === "back") return go(state.step - 1);
  if (b.id === "theme-toggle") return toggleTheme();
  if (b.id === "copy") {
    navigator.clipboard.writeText(resultText()).then(() => (b.textContent = "Copied"), () => (b.textContent = "Could not copy"));
    return setTimeout(() => (b.textContent = "Copy result"), 1800);
  }
  if (b.dataset.model) {
    state.model = b.dataset.model;
    const sizes = Object.keys(phone().storages).map(Number);
    state.storage = sizes.length === 1 ? sizes[0] : null;
  } else if (b.dataset.size) state.storage = Number(b.dataset.size);
  else if (b.dataset.yn) state.yesNo[b.dataset.yn] = b.dataset.v === "1";
  else if (b.dataset.tile) state.picked.has(b.dataset.tile) ? state.picked.delete(b.dataset.tile) : state.picked.add(b.dataset.tile);
  else return;
  drawStep();
});

document.addEventListener("input", (e) => {
  if (e.target.id === "search") {
    state.query = e.target.value;
    const at = e.target.selectionStart;
    drawStep();
    $("search").focus();
    $("search").setSelectionRange(at, at);
  } else if (e.target.id === "offer") {
    state.offer = e.target.value;
    const at = e.target.selectionStart;
    drawStep();
    $("offer").focus();
    $("offer").setSelectionRange(at, at);
  }
});

// ---------- Theme ----------

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.classList.add("theme-switching");
  root.dataset.theme = next;
  setTimeout(() => root.classList.remove("theme-switching"), 350);
  try { localStorage.setItem("priceproof.theme", next); } catch (e) {}
  $("theme-toggle").setAttribute("aria-label", `Switch to ${next === "dark" ? "light" : "dark"} mode`);
}

// ---------- Start ----------
// The main page can send the phone it was showing: deep.html?model=...&storage=...

const params = new URLSearchParams(location.search);
if (params.get("model") && ds.phones.some((p) => p.model === params.get("model"))) {
  state.model = params.get("model");
  const s = Number(params.get("storage"));
  if (phone().storages[s]) state.storage = s;
}
$("theme-toggle").setAttribute("aria-label", `Switch to ${document.documentElement.dataset.theme === "dark" ? "light" : "dark"} mode`);
drawStep();

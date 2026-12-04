// backend/data.js
// The sales data: 200 sample sales, the CSV reader, and how a phone becomes a row of numbers.
// No page code here. model.js uses these functions.

const CONDITIONS = ["Excellent", "Good", "Fair"];
const STORAGE_OPTIONS = [32, 64, 128, 256, 512, 1024];

// ---------- Small helpers ----------

function dot(a, b) {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s;
}

// A tiny random number generator with a seed, so the demo data is the same every time.
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- Demo data: 200 past sales ----------

// Launch price of a 128 GB model, in rupees.
const LAUNCH_PRICE = { Apple: 72000, Samsung: 58000, Google: 52000, OnePlus: 42000, Xiaomi: 24000 };
const CONDITION_EFFECT = { Excellent: 0, Good: -0.1, Fair: -0.26 };

function generateSeed(n = 200, seed = 42) {
  const rand = mulberry32(seed);
  const brands = Object.keys(LAUNCH_PRICE);
  const storages = [64, 128, 128, 256, 256, 512];
  const gauss = () => {
    const u = Math.max(rand(), 1e-9);
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
  };
  const rows = [];
  for (let i = 0; i < n; i++) {
    const brand = brands[Math.floor(rand() * brands.length)];
    const ageYears = Math.round(rand() * 60) / 10; // 0.0 to 6.0 years
    const storageGb = storages[Math.floor(rand() * storages.length)];
    const r = rand();
    const condition = r < 0.35 ? "Excellent" : r < 0.8 ? "Good" : "Fair";
    const lnPrice =
      Math.log(LAUNCH_PRICE[brand]) -
      0.12 - // value lost when the box is opened
      0.25 * ageYears +
      0.11 * Math.log2(storageGb / 128) +
      CONDITION_EFFECT[condition] +
      0.07 * gauss();
    rows.push({ ageYears, storageGb, brand, condition, priceInr: Math.round(Math.exp(lnPrice) / 50) * 50 });
  }
  return rows;
}

// ---------- Reading a CSV file ----------

// Split CSV text into rows of cells. Handles "quoted, values" and "" inside quotes.
function splitCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(cell); cell = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += ch;
  }
  row.push(cell);
  rows.push(row);
  return rows;
}

// Other names people use for each column.
const HEADER_ALIASES = {
  ageYears: ["age_years", "age", "ageyears", "years"],
  storageGb: ["storage_gb", "storage", "storagegb", "gb"],
  brand: ["brand", "make"],
  condition: ["condition", "cond"],
  priceInr: ["price_inr", "price", "priceinr", "sale_price", "sold_price"],
};

// Columns a file may have but does not need. With them, Fairo knows the exact phone and its price when new.
const OPTIONAL_ALIASES = {
  model: ["model", "phone", "model_name"],
  newPriceInr: ["new_price_inr", "new_price", "price_new", "launch_price", "mrp"],
  // "sell" = what a shop pays you for the phone. "refurb" = what a shop sells it for, after fixing it up.
  kind: ["kind", "price_type"],
};

// Returns { rows, skipped: [{line, reason}], error? }
function parseCsv(text) {
  if (!text || !text.trim()) return { rows: [], skipped: [], error: "The file is empty." };

  // Each item keeps its line number, so the skip report can point at it. Blank lines are dropped.
  const data = splitCsv(text.trim())
    .map((cells, i) => ({ cells, line: i + 1 }))
    .filter((r) => r.cells.some((c) => c.trim() !== ""));
  if (data.length < 2) return { rows: [], skipped: [], error: "The file has a header but no data rows." };

  const header = data[0].cells.map((h) => h.trim().toLowerCase().replace(/\s+/g, "_"));
  const col = {};
  const missing = [];
  for (const key of Object.keys(HEADER_ALIASES)) {
    const idx = header.findIndex((h) => HEADER_ALIASES[key].includes(h));
    if (idx === -1) missing.push(HEADER_ALIASES[key][0]);
    col[key] = idx;
  }
  if (missing.length) {
    return { rows: [], skipped: [], error: `Missing column(s): ${missing.join(", ")}. Found: ${header.join(", ")}.` };
  }
  for (const key of Object.keys(OPTIONAL_ALIASES)) col[key] = header.findIndex((h) => OPTIONAL_ALIASES[key].includes(h));

  const rows = [];
  const skipped = [];
  for (let i = 1; i < data.length; i++) {
    const cells = data[i].cells;
    const line = i + 1;
    const cell = (k) => (cells[col[k]] ?? "").trim();
    const num = (k) => {
      const raw = cell(k).replace(/[₹,\s]/g, "").replace(/gb$/i, "");
      return raw === "" ? NaN : Number(raw);
    };

    const age = num("ageYears");
    const storage = num("storageGb");
    const price = num("priceInr");
    const brandRaw = cell("brand");
    const condition = CONDITIONS.find((c) => c.toLowerCase() === cell("condition").toLowerCase());
    const hasNew = col.newPriceInr >= 0;
    const newPrice = hasNew ? num("newPriceInr") : undefined;
    const kind = col.kind >= 0 ? cell("kind").toLowerCase() : undefined;

    let reason = "";
    if (cells.length > header.length) reason = `${cells.length} values but ${header.length} columns (unquoted comma, e.g. 41,500?)`;
    else if (cell("priceInr") === "") reason = "missing price";
    else if (!Number.isFinite(price)) reason = `price "${cell("priceInr")}" is not a number`;
    else if (price <= 0) reason = `price ${price} must be above 0`;
    else if (!Number.isFinite(age)) reason = `age "${cell("ageYears")}" is not a number`;
    else if (age < 0 || age > 15) reason = `age ${age} is outside 0–15 years`;
    else if (!Number.isFinite(storage) || storage <= 0) reason = `storage "${cell("storageGb")}" is not valid`;
    else if (!brandRaw) reason = "missing brand";
    else if (!condition) reason = `condition "${cell("condition")}" must be Excellent, Good or Fair`;
    else if (hasNew && !(newPrice > 0)) reason = `new price "${cell("newPriceInr")}" is not a number above 0`;
    else if (kind !== undefined && kind !== "sell" && kind !== "refurb") reason = `kind "${cell("kind")}" must be sell or refurb`;

    if (reason) { skipped.push({ line, reason }); continue; }
    let brand = brandRaw.charAt(0).toUpperCase() + brandRaw.slice(1);
    if (brand === "Oneplus") brand = "OnePlus";
    const row = { ageYears: age, storageGb: storage, brand, condition, priceInr: price };
    if (col.model >= 0 && cell("model")) row.model = cell("model");
    if (hasNew) row.newPriceInr = newPrice;
    if (kind) row.kind = kind;
    rows.push(row);
  }
  if (rows.length === 0) return { rows, skipped, error: "No valid rows left after checks." };
  return { rows, skipped };
}

// ---------- Turning rows into numbers (the matrix X) ----------

// One row of X: [1, age, log2(storage), brand flags..., condition flags..., ln(new price) when known,
// shop-pays flag when the data has both kinds of price]
// One brand (Apple) and one condition (Excellent) have no flag. They are the "base" phone,
// already inside the first weight. Without this, XᵀX has no inverse.
function encodeRow(age, storage, brand, condition, brandCols, condCols, newPrice, shopPays) {
  const x = [
    1,
    age,
    Math.log2(storage),
    ...brandCols.map((b) => (b === brand ? 1 : 0)),
    ...condCols.map((c) => (c === condition ? 1 : 0)),
  ];
  if (newPrice !== undefined) x.push(Math.log(newPrice));
  if (shopPays !== undefined) x.push(shopPays ? 1 : 0);
  return x;
}

// The phones in the data: each model with its brand, age and price when new for each storage size.
function buildCatalog(rows) {
  const map = new Map();
  for (const r of rows) {
    if (!r.model) continue;
    if (!map.has(r.model)) map.set(r.model, { model: r.model, brand: r.brand, ageYears: r.ageYears, storages: {}, quotes: {} });
    if (r.newPriceInr) map.get(r.model).storages[r.storageGb] = r.newPriceInr;
    // A real "shop pays up to" quote for a phone in top condition, when the data has one.
    if (r.kind === "sell") map.get(r.model).quotes[r.storageGb] = r.priceInr;
  }
  // Newest first inside each brand.
  return [...map.values()].sort((a, b) => a.brand.localeCompare(b.brand) || a.ageYears - b.ageYears || a.model.localeCompare(b.model));
}

function buildDataset(rows) {
  const brands = [...new Set(rows.map((r) => r.brand))].sort();
  const baseBrand = brands.includes("Apple") ? "Apple" : brands[0];
  const conditions = CONDITIONS.filter((c) => rows.some((r) => r.condition === c));
  const baseCondition = conditions[0];
  const brandCols = brands.filter((b) => b !== baseBrand);
  const condCols = conditions.filter((c) => c !== baseCondition);
  const ages = rows.map((r) => r.ageYears);
  const storages = rows.map((r) => r.storageGb);
  // Use the price when new only if every row has it.
  const hasNew = rows.length > 0 && rows.every((r) => r.newPriceInr > 0);
  const newPrices = hasNew ? rows.map((r) => r.newPriceInr).sort((a, b) => a - b) : [];
  // With both kinds of price, one more flag learns the gap between what shops pay and what they charge.
  const hasKind = rows.some((r) => r.kind === "sell") && rows.some((r) => r.kind === "refurb");
  return {
    rows,
    X: rows.map((r) => encodeRow(r.ageYears, r.storageGb, r.brand, r.condition, brandCols, condCols,
      hasNew ? r.newPriceInr : undefined, hasKind ? r.kind === "sell" : undefined)),
    y: rows.map((r) => Math.log(r.priceInr)),
    prices: rows.map((r) => r.priceInr),
    featureNames: ["bias", "age", "log2_storage", ...brandCols.map((b) => "brand_" + b), ...condCols.map((c) => "cond_" + c), ...(hasNew ? ["log_new_price"] : []), ...(hasKind ? ["shop_pays"] : [])],
    hasNew,
    hasKind,
    medianNewPrice: hasNew ? newPrices[newPrices.length >> 1] : null,
    phones: buildCatalog(rows),
    brands,
    baseBrand,
    conditions,
    baseCondition,
    ranges: {
      ageYears: [Math.min(...ages), Math.max(...ages)],
      storageGb: [Math.min(...storages), Math.max(...storages)],
      newPriceInr: hasNew ? [newPrices[0], newPrices[newPrices.length - 1]] : null,
    },
  };
}

// ---------- A messy sample file, for the "Try a messy file" button ----------

const MESSY_CSV = `Age, Storage, Brand, Condition, Price
0.4, 512GB, apple, Good,"₹60,950"
1.4, 256GB, google, Good,"₹35,000"
3.1, 128GB, oneplus, Good,"₹13,950"
5.9, 128GB, samsung, Fair,"₹9,800"
1.7, 256GB, apple, Good,"₹48,300"
2.5, 128, Samsung, Good,
3.7, 256GB, google, Fair,"₹16,700"
0.2, 128GB, xiaomi, Good,"₹20,050"
4.6, 128GB, apple, Good,"₹19,850"
4.1, 128GB, oneplus, Good,"₹13,250"
1.9, 128GB, xiaomi, Good,"₹13,250"
5.5, 256GB, oneplus, Fair,"₹8,600"
3.2, 256GB, apple, Fair,"₹24,950"
two, 64, Xiaomi, Fair, 9000
5.8, 512GB, google, Good,"₹12,750"
2, 256GB, google, Good,"₹29,750"
4.9, 128GB, google, Good,"₹11,650"
1.4, 64GB, samsung, Excellent,"₹32,850"
0.1, 256GB, oneplus, Good,"₹38,850"
5.9, 256GB, samsung, Fair,"₹10,450"
6, 256GB, apple, Good,"₹12,950"
4.9, 512GB, samsung, Good,"₹18,150"
1, 256, Apple, Mint, 61000
4.4, 512GB, oneplus, Good,"₹12,600"
5.1, 128GB, oneplus, Good,"₹8,650"
1.5, 128GB, apple, Good,"₹45,300"
0.1, 64GB, apple, Fair,"₹43,550"
2.4, 128GB, apple, Good,"₹29,750"
4.3, 256GB, oneplus, Good,"₹12,350"
1.8, 256GB, google, Good,"₹29,650"
5, 256GB, xiaomi, Good,"₹6,750"
3, 128, Google, Good, -4500
2.2, 128GB, samsung, Fair,"₹25,100"
2.6, 128GB, google, Good,"₹23,650"
5.9, 512GB, google, Good,"₹11,550"
3.3, 256GB, xiaomi, Excellent,"₹9,950"
5.1, 128GB, oneplus, Excellent,"₹9,800"
5.8, 128GB, oneplus, Excellent,"₹8,500"
4.7, 256GB, xiaomi, Fair,"₹6,400"
3.2, 128GB, samsung, Good,"₹20,150"
22, 128, OnePlus, Fair, 3000
3.7, 256GB, oneplus, Excellent,"₹15,800"
4.3, 128GB, apple, Good,"₹20,900"
0.9, 64GB, xiaomi, Excellent,"₹14,300"
5.1, 256GB, xiaomi, Fair,"₹4,600"
4.1, 256GB, xiaomi, Excellent,"₹8,800"
0, 128GB, xiaomi, Good,"₹21,900"
1.6, 256GB, xiaomi, Excellent,"₹15,800"
2.7, 512GB, apple, Excellent,"₹36,150"
4.1, 128GB, oneplus, Good,"₹10,450"
1.5, 128, , Good, 21000
3.3, 128GB, google, Good,"₹17,600"
0.2, 128GB, xiaomi, Good,"₹18,200"
3.9, 128GB, xiaomi, Excellent,"₹9,300"
1.5, 256GB, oneplus, Excellent,"₹26,600"
1, 256GB, oneplus, Excellent,"₹33,500"
0.2, 64GB, xiaomi, Fair,"₹13,600"
4.2, 128GB, google, Good,"₹12,800"
5.1, 64GB, oneplus, Good,"₹9,250"
4, abc, Samsung, Excellent, 15000
1.6, 64GB, xiaomi, Excellent,"₹13,150"
5.2, 256GB, xiaomi, Good,"₹5,700"
4.1, 128GB, oneplus, Good,"₹11,750"
3, 256GB, samsung, Good,"₹24,000"
4.4, 256GB, samsung, Good,"₹17,950"
2, 128, Apple, Good, 41,500
3.3, 256GB, apple, Good,"₹30,000"
5.7, 256GB, google, Good,"₹10,950"`;

// Lets node load this file for testing. Browsers ignore it.
if (typeof module !== "undefined") {
  module.exports = { CONDITIONS, STORAGE_OPTIONS, dot, mulberry32, generateSeed, parseCsv, encodeRow, buildDataset, MESSY_CSV };
}

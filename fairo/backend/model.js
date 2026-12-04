// backend/model.js
// The maths behind Fairo. Uses data.js, which loads first.
//
// The idea in one line:
//   ln(price) = w0 + w1*age + w2*log2(storage) + brand effect + condition effect
// We find the weights w two ways and check that both give the same answer:
//   1. Normal equation: solve (XᵀX) w = Xᵀy in one go.
//   2. Gradient descent: start at w = 0 and walk downhill, step by step.

// In node (for testing), load data.js first. Browsers skip this.
if (typeof module !== "undefined") Object.assign(globalThis, require("./data.js"));

// ---------- Scores ----------

// R² and typical error in rupees, plus the spread of errors on the ln scale.
function metrics(ds, w) {
  const n = ds.y.length;
  let ssRes = 0, ssTot = 0, lnRes = 0;
  const meanPrice = ds.prices.reduce((a, b) => a + b, 0) / n;
  for (let i = 0; i < n; i++) {
    const lnPred = dot(ds.X[i], w);
    const err = ds.prices[i] - Math.exp(lnPred);
    ssRes += err * err;
    ssTot += (ds.prices[i] - meanPrice) ** 2;
    lnRes += (ds.y[i] - lnPred) ** 2;
  }
  return {
    r2: ssTot === 0 ? 0 : 1 - ssRes / ssTot,
    rmseInr: Math.sqrt(ssRes / n),
    residualStd: Math.sqrt(lnRes / Math.max(n - w.length, 1)),
  };
}

// Columns (except the first) that never change. They break the normal equation.
function constantColumns(ds) {
  const out = [];
  for (let j = 1; j < ds.featureNames.length; j++) {
    const first = ds.X[0][j];
    if (ds.X.every((row) => row[j] === first)) out.push(ds.featureNames[j]);
  }
  return out;
}

// ---------- Method 1: normal equation ----------

// Solve A x = b with Gaussian elimination. Returns null if there is no single answer.
function solve(A, b) {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  const scale = Math.max(...A.map((r, i) => Math.abs(r[i])), 1);
  for (let c = 0; c < n; c++) {
    let p = c; // pick the biggest number in this column as the pivot
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    if (Math.abs(M[p][c]) < 1e-10 * scale) return null;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = c + 1; r < n; r++) {
      const f = M[r][c] / M[c][c];
      for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k];
    }
  }
  const x = new Array(n).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let s = M[r][n];
    for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k];
    x[r] = s / M[r][r];
  }
  return x;
}

function fitNormal(ds) {
  const t0 = performance.now();
  const d = ds.featureNames.length;
  const n = ds.X.length;
  const XtX = Array.from({ length: d }, () => new Array(d).fill(0));
  const Xty = new Array(d).fill(0);
  for (let i = 0; i < n; i++) {
    const row = ds.X[i];
    for (let a = 0; a < d; a++) {
      Xty[a] += row[a] * ds.y[i];
      for (let b = 0; b < d; b++) XtX[a][b] += row[a] * row[b];
    }
  }
  const w = n >= d ? solve(XtX, Xty) : null;
  const ms = performance.now() - t0;
  if (!w) {
    const constant = constantColumns(ds);
    const message =
      n < d ? `Only ${n} rows for ${d} unknowns. The exact method needs at least ${d}.`
      : constant.length ? `Column ${constant.join(", ")} never changes, so XᵀX has no inverse.`
      : "Two or more columns carry the same information, so XᵀX has no inverse.";
    return { method: "normal", weights: new Array(d).fill(0), r2: 0, rmseInr: 0, residualStd: 0, ms, status: "singular", message };
  }
  return { method: "normal", weights: w, ...metrics(ds, w), ms, status: "ok" };
}

// ---------- Method 2: gradient descent ----------

const DEFAULT_GD = { learningRate: 0.3, maxEpochs: 20000, tolerance: 1e-16, scale: true };
// Without scaling, a bigger step blows up; this one is stable but very slow.
const UNSCALED_LR = 0.01;
const UNSCALED_EPOCHS = 1000; // enough to show it has not finished, without freezing the page

// Walk downhill on the error L(w) = average of (Xw − y)².
// With scale on, every column is first changed to mean 0 and spread 1, which makes the walk much faster.
// Returns the final fit and every step taken (for the animation).
function gradientDescent(ds, opts = DEFAULT_GD) {
  const t0 = performance.now();
  const n = ds.X.length;
  const d = ds.featureNames.length;
  const mean = new Array(d).fill(0);
  const std = new Array(d).fill(1);
  if (opts.scale) {
    for (let j = 1; j < d; j++) {
      let m = 0;
      for (let i = 0; i < n; i++) m += ds.X[i][j];
      m /= n;
      let v = 0;
      for (let i = 0; i < n; i++) v += (ds.X[i][j] - m) ** 2;
      mean[j] = m;
      std[j] = Math.sqrt(v / n) || 1;
    }
  }
  // One flat list of numbers (row after row) is much faster to loop over than a list of lists.
  const Xs = new Float64Array(n * d);
  for (let i = 0; i < n; i++) for (let j = 0; j < d; j++) Xs[i * d + j] = j === 0 ? 1 : (ds.X[i][j] - mean[j]) / std[j];
  const y = Float64Array.from(ds.y);

  // Turn weights for the scaled columns back into weights for the real columns.
  const unscale = (ws) => {
    const w = Array.from(ws, (v, j) => (j === 0 ? v : v / std[j]));
    for (let j = 1; j < d; j++) w[0] -= (ws[j] * mean[j]) / std[j];
    return w;
  };

  const ws = new Float64Array(d);
  const grad = new Float64Array(d);
  const steps = [];
  let prevLoss = Infinity;
  let firstLoss = 0;
  let epoch;
  let status = "max-epochs";

  for (epoch = 1; epoch <= opts.maxEpochs; epoch++) {
    grad.fill(0);
    let sse = 0;
    for (let i = 0, k = 0; i < n; i++, k += d) {
      let r = 0;
      for (let j = 0; j < d; j++) r += Xs[k + j] * ws[j];
      r -= y[i];
      sse += r * r;
      for (let j = 0; j < d; j++) grad[j] += r * Xs[k + j];
    }
    const loss = sse / n;
    if (epoch === 1) firstLoss = loss;
    if (!Number.isFinite(loss) || loss > firstLoss * 1e6) { status = "diverged"; break; }
    for (let j = 0; j < d; j++) ws[j] -= (opts.learningRate * grad[j]) / n;
    steps.push({ epoch, loss, weights: unscale(ws) });
    if (Math.abs(prevLoss - loss) < opts.tolerance) { status = "ok"; break; }
    prevLoss = loss;
  }

  const w = unscale(ws);
  const finite = w.every(Number.isFinite);
  const m = finite ? metrics(ds, w) : { r2: 0, rmseInr: 0, residualStd: 0 };
  const message =
    status === "diverged" ? "Steps grew instead of shrinking. The learning rate is too big for unscaled features."
    : status === "max-epochs" ? `Stopped after ${opts.maxEpochs.toLocaleString()} steps before reaching the minimum.`
    : undefined;
  const fit = {
    method: "gd",
    weights: finite ? w : new Array(d).fill(0),
    ...m,
    ms: performance.now() - t0,
    epochs: Math.min(epoch, opts.maxEpochs),
    status,
    message,
  };
  return { fit, steps };
}

function fitGD(ds, opts = DEFAULT_GD) {
  return gradientDescent(ds, opts).fit;
}

// ---------- Real shop quote ----------

// When a shop's real "pays up to" quote is known for this exact phone, start from it.
// e = the model's estimate for the phone as described, top = the same phone in top condition.
// The model's condition effect still applies, and "up to" is the ceiling of the range.
// ceiling = the quote moved to the age asked about (optional). Without it, the quote itself is the ceiling.
function anchorToQuote(e, top, quote, ceiling = quote) {
  if (!quote) return e;
  const k = quote / top.priceInr;
  const priceInr = e.priceInr * k;
  const out = { ...e, priceInr, lowInr: e.lowInr * k, highInr: Math.min(e.highInr * k, Math.max(ceiling, priceInr)), fromQuote: true };
  if (e.offerVerdict) out.offerVerdict = offerVerdict(e.offerVerdict.offerInr, priceInr);
  return out;
}

// Price for a known phone model, starting from the shop's real quote for that storage size.
// The quote is for the phone at its REAL age, in top condition. We compare the formula at that
// same age, so the age you pick still moves the price (about −4% a year).
// The storage effect comes from the shop: some shops pay almost the same for every size.
// ph = the phone from the data (ph.quotes and ph.storages, by storage size).
function priceWithQuotes(fit, ds, ph, input) {
  const e = estimate(fit, ds, input);
  const quote = ph && ph.quotes[input.storageGb];
  if (!quote) return e;
  // The formula's price in top condition, at an age.
  const topAt = (age) => estimate(fit, ds, { ...input, condition: "Excellent", ageYears: age, offerInr: 0 }).priceInr;
  const top = topAt(ph.ageYears);
  // The quote moved to the chosen age: the most a shop would pay for a top-condition phone that old.
  const ceiling = quote * topAt(input.ageYears) / top;
  return anchorToQuote(e, { priceInr: top }, quote, ceiling);
}

// ---------- Do both methods agree? ----------

function compare(a, b, names) {
  const rows = names.map((feature, i) => ({
    feature,
    normal: a.weights[i],
    gd: b.weights[i],
    gap: Math.abs(a.weights[i] - b.weights[i]),
  }));
  const maxGap = Math.max(...rows.map((r) => r.gap));
  const agree = a.status === "ok" && b.status === "ok" && maxGap < 1e-3;
  let explanation;
  if (a.status === "singular")
    explanation = `The exact method cannot run: ${a.message} Gradient descent still finds a usable formula.`;
  else if (agree)
    explanation = "Both methods give the same formula. The squared error is a bowl with one lowest point. The normal equation jumps straight to it. Gradient descent walks down to it.";
  else if (b.status === "diverged")
    explanation = "Gradient descent blew up. Without scaling, log2(storage) is ~8 while one-hot columns are 0 or 1, so one learning rate cannot fit every direction.";
  else
    explanation = "Gradient descent has not reached the bottom yet. Without scaling, the bowl is long and thin, so each step zig-zags across it and progress along the valley is slow.";
  return { rows, maxGap, agree, explanation };
}

// ---------- Price for one phone ----------

// input = { brand, ageYears, storageGb, condition, offerInr }
function estimate(fit, ds, input) {
  const brandCols = ds.featureNames.filter((f) => f.startsWith("brand_")).map((f) => f.slice(6));
  const condCols = ds.featureNames.filter((f) => f.startsWith("cond_")).map((f) => f.slice(5));
  const warnings = [];
  // Price when new: from the input, or the middle of the data when it is not known.
  let newPrice;
  if (ds.hasNew) {
    newPrice = input.newPriceInr > 0 ? input.newPriceInr : ds.medianNewPrice;
    if (!(input.newPriceInr > 0)) warnings.push(`Price when new not given. Used a typical phone (₹${Math.round(ds.medianNewPrice).toLocaleString("en-IN")}).`);
  }
  // The price shown is what a shop should pay you, when the data knows that.
  let x = encodeRow(input.ageYears, input.storageGb, input.brand, input.condition, brandCols, condCols, newPrice,
    ds.hasKind ? true : undefined);

  if (!ds.brands.includes(input.brand)) {
    // Unknown brand: use the average brand effect (the base brand counts as 0).
    const avg = 1 / (brandCols.length + 1);
    x = x.map((v, j) => (j >= 3 && j < 3 + brandCols.length ? avg : v));
    warnings.push(`"${input.brand}" is not in the training data. Used the average brand effect.`);
  }
  if (!ds.conditions.includes(input.condition))
    warnings.push(`No "${input.condition}" phones in the data. Treated as ${ds.baseCondition}.`);

  const [aMin, aMax] = ds.ranges.ageYears;
  const [sMin, sMax] = ds.ranges.storageGb;
  const ageOut = input.ageYears < aMin || input.ageYears > aMax;
  const storageOut = input.storageGb < sMin || input.storageGb > sMax;
  if (ageOut) warnings.push(`Age ${input.ageYears} y is outside the data (${aMin}–${aMax} y). Low confidence.`);
  if (storageOut) warnings.push(`Storage ${input.storageGb} GB is outside the data (${sMin}–${sMax} GB). Low confidence.`);
  const newOut = ds.hasNew && (newPrice < ds.ranges.newPriceInr[0] || newPrice > ds.ranges.newPriceInr[1]);
  if (newOut) warnings.push(`A new price of ₹${Math.round(newPrice).toLocaleString("en-IN")} is outside the data. Low confidence.`);

  const ln = dot(x, fit.weights);
  // 95% of similar phones fall inside this band. Twice as wide when we guess outside the data.
  const spread = 1.96 * fit.residualStd * (ageOut || storageOut || newOut ? 2 : 1);
  const out = {
    priceInr: Math.exp(ln),
    lowInr: Math.exp(ln - spread),
    highInr: Math.exp(ln + spread),
    extrapolated: ageOut || storageOut || newOut,
    warnings,
  };
  if (input.offerInr && input.offerInr > 0) out.offerVerdict = offerVerdict(input.offerInr, out.priceInr);
  return out;
}

// More than 10% below the fair price is too low, more than 10% above is above market.
function offerVerdict(offerInr, priceInr) {
  const diffPct = ((offerInr - priceInr) / priceInr) * 100;
  return { offerInr, diffPct, label: diffPct < -10 ? "Too low" : diffPct > 10 ? "Above market" : "Fair" };
}

// A weight w on the ln scale multiplies the price by e^w. This gives the % change.
const pctEffect = (w) => (Math.exp(w) - 1) * 100;

// ---------- Test on phones it never saw ----------

function subset(ds, idx) {
  return { ...ds, X: idx.map((i) => ds.X[i]), y: idx.map((i) => ds.y[i]), prices: idx.map((i) => ds.prices[i]) };
}

// Hide a random 20% of sales, learn from the other 80%, then price the hidden ones.
function holdout(ds, testFrac = 0.2, seed = 11) {
  const n = ds.X.length;
  const testN = Math.round(n * testFrac);
  if (n < 20 || testN < 4) return null;
  const rand = mulberry32(seed);
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  const train = subset(ds, idx.slice(testN));
  const test = subset(ds, idx.slice(0, testN));
  const fit = fitNormal(train);
  if (fit.status !== "ok") return null;
  const tm = metrics(test, fit.weights);
  const points = test.X.map((x, i) => ({ actual: test.prices[i], predicted: Math.exp(dot(x, fit.weights)) }));
  const mapePct = (points.reduce((s, p) => s + Math.abs(p.predicted - p.actual) / p.actual, 0) / points.length) * 100;
  return {
    trainN: n - testN,
    testN,
    train: { r2: fit.r2, rmseInr: fit.rmseInr },
    test: { r2: tm.r2, rmseInr: tm.rmseInr, mapePct },
    points,
  };
}

// ---------- Error bowl: the error for many pairs of two weights ----------

// Keep every weight at the exact answer except weights i and j, and work out the error on a grid.
function lossSlice(ds, w, i, j, xr, yr, nx = 64, ny = 44) {
  const n = ds.X.length;
  let r2 = 0, ri = 0, rj = 0, ii = 0, jj = 0, ij = 0;
  for (let k = 0; k < n; k++) {
    const x = ds.X[k];
    const r = ds.y[k] - dot(x, w);
    r2 += r * r; ri += r * x[i]; rj += r * x[j];
    ii += x[i] * x[i]; jj += x[j] * x[j]; ij += x[i] * x[j];
  }
  [r2, ri, rj, ii, jj, ij] = [r2, ri, rj, ii, jj, ij].map((v) => v / n);
  const xs = Array.from({ length: nx }, (_, c) => xr[0] + ((xr[1] - xr[0]) * c) / (nx - 1));
  const ys = Array.from({ length: ny }, (_, r) => yr[0] + ((yr[1] - yr[0]) * r) / (ny - 1));
  let min = Infinity, max = -Infinity;
  const z = ys.map((b) =>
    xs.map((a) => {
      const da = a - w[i], db = b - w[j];
      const v = r2 - 2 * da * ri - 2 * db * rj + da * da * ii + 2 * da * db * ij + db * db * jj;
      if (v < min) min = v;
      if (v > max) max = v;
      return v;
    }),
  );
  return { xs, ys, z, min, max };
}

// Lets node load this file for testing. Browsers ignore it.
if (typeof module !== "undefined") {
  module.exports = { fitNormal, fitGD, gradientDescent, compare, estimate, anchorToQuote, priceWithQuotes, offerVerdict, holdout, lossSlice, pctEffect, metrics };
}

# Fairo: your explainer guide

**The name:** Fairo comes from "fair offer" and sounds like "fair". It says what the app does: tells you if the offer for your phone is fair. The logo is an F whose two arms are split from the stem and are the same length, so they also read as "=". Fair means equal: the price you are offered should equal what the phone is worth. It sits in an orange rounded square (navy in light mode), next to "fairo" in lowercase. The same mark is the browser tab icon. The site lives in the `fairo` folder. Saved settings still use the old name `priceproof` inside, so nothing breaks.

Read this once before the mentors come. Every part of the project is here in plain words.

---

## 1. The 1-line pitch

"Fairo tells a seller if an offer for their used phone is fair. It learns the price formula from past sales in two independent ways and proves both give the same answer."

## 2. The problem (PS-9)

- People sell old phones and do not know a fair price. Shops make low offers.
- The task: learn a formula from past sales (age, storage, price), predict a new price, and find the formula **two different ways**, then compare them.

## 3. The demo, step by step (3 minutes)

The page has three parts, top to bottom: **Check your phone** (for sellers), **How it works** (3 steps), and **The maths** (for judges).

1. **Story (top of the page).** "Riya has an iPhone 16, 128 GB, good condition. A shop offers ₹24,000. Is that fair?" Click **Check my phone**. The checker opens already filled in with Riya's phone and offer, and answers: fair price to sell **₹50,896**, **Too low**, ask for at least ₹32,632. Below it: "A large resale store pays up to ₹52,800 for this phone in perfect condition." The model priced this live when the page opened.
2. **Check a phone.** Click **Check my phone**. Search for a phone (try "s25 ultra"), pick storage and condition, and type the offer. The age is filled in from the model. "Other phone…" asks for the brand and the price when new. The price on the right changes at once. No training button is needed.
3. **Verdict.** "Too low" box in red with advice: "Do not accept yet. Ask for at least ₹32,632." Below it: "Both methods agree" and "Tested on 1,263 listings it never saw: 18.1% average error".
4. **Edge case.** Move age to 9 years. The app warns "outside the data, low confidence", and the range gets wider. Pick **Other phone…** and type "Nokia": it uses the average brand effect, with a note.
5. **Light and dark.** Click the sun/moon button in the top bar. Everything changes colour, charts too.
6. **How it works.** Scroll down. 3 cards: learns from 6,314 real prices, finds the formula two ways, tested on phones it never saw.
7. **The maths. Train.** Click **Train both methods**.
   - The normal equation answers in about 1 ms.
   - Gradient descent animates. The error curve drops, and the sand dots slide onto the orange ticks.
   - A green box says **"Both methods agree"**, with a gap of about 0.000002.
8. **Why they agree.** "The error is shaped like a bowl with one lowest point. One method jumps to it. The other walks down to it." Show the error bowl.
9. **Why they can disagree.** Turn **Feature scaling** off and train again. Gradient descent stops after 1,000 steps and has not finished. The path on the bowl overshoots and bounces. "This is why scaling matters." Turn scaling back on after.
10. **Messy data.** In "Past sales", click **Try a messy file**. 8 bad rows are skipped, each with a reason. "Real data is dirty. We do not crash."
11. **Unseen phones.** "We hid 1,263 prices and predicted them. Average error is 18.1%. The dots follow the 'perfect' line, with spread."
12. **Deep check.** Click **Deep check** at the top right. It opens with the same phone. Answer: calls, touch, screen original, screen and body marks, faults, extras. The price on the right changes with each answer. The last step shows the price, each cut, and an offer check.
    - The start price is the shop's real quote, or the model when there is none. The cut for each fault is a fixed rule of thumb (for example a broken screen −30%), not learned from data. The data has no prices per fault.
13. **Copy.** Back in the checker, click **Copy result**. A short list is copied: phone, fair price, usual range, and the offer verdict.

(Click **Reset** in "Past sales" before the demo so the real data is loaded.)

After step 1, scroll slowly: the picture of the checker lies flat.

---

## 4. How it works

### 4.1 Data (`backend/data.js`)
- Each sale is one row: `age_years, storage_gb, brand, condition, price_inr`. Two more columns are optional: `model` and `new_price_inr`.
- **Real data (`backend/sales.js`):** 6,314 prices from Cashify, 1,000 models from 10 brands, read on 3 December 2026. Column `kind` says which price it is: `sell` (1,239 rows) is what the shop pays you for a phone in top condition (its "get up to" quote). `refurb` (5,075 rows) is what the shop sells a refurbished phone for. Made by `backend/update_prices.py`; run it again for fresh prices. The price when new is Cashify's list price for that model and storage. One row per model, condition and storage (the middle price across colours). Age comes from each phone's announcement date. Cashify's "Superb" grade is called "Excellent". Left out: phones older than 8 years, under 16 GB, or under ₹1,000. The old made-up generator (`generateSeed`) is still in `data.js` but no longer used by the page.
- **CSV reader:** written by hand in `splitCsv` (it handles quoted values like "₹41,500"). It accepts headers in different forms ("Age", "age_years"), removes ₹ signs, commas and "GB", and checks every row.

### 4.2 Features: how a phone becomes numbers
Each phone becomes 16 numbers:

| Column | Meaning |
|---|---|
| 1 | Bias (the starting value) |
| age | Years old |
| log2(storage) | 128 GB → 7, 256 GB → 8. Each doubling adds the same effect |
| brand_Google, brand_Motorola, brand_Nothing, brand_OnePlus, brand_Oppo, brand_Realme, brand_Samsung, brand_Vivo, brand_Xiaomi | 1 if that brand, else 0. Apple is the base, so it has no column |
| cond_Good, cond_Fair | 1 if that condition, else 0. Excellent is the base |
| ln(price when new) | Only when every row has it. A pricier phone keeps a higher price |
| shop_pays | 1 for a shop's buying price, 0 for its refurbished selling price. Learns the shop's cut: about −32% |

**Why drop one brand and one condition?** If every brand had a column, the brand columns would always add up to 1, the same as the bias column. Then the matrix has no inverse. This is called the "dummy variable trap".

**Why predict ln(price) and not price?** Phones lose a **percentage** of their value each year, not a fixed amount. With ln(price), each weight is a percentage effect, and the price can never be negative. It is still linear regression, so both methods still work.

### 4.3 Method A: normal equation (`fitNormal` in `backend/model.js`)
- Formula: **w = (XᵀX)⁻¹ Xᵀy**.
- X is the 6,314×16 table of numbers. y is ln(price). w is the 16 weights.
- We build XᵀX (16×16) and Xᵀy (16 values), then solve the system with **Gaussian elimination with partial pivoting**. That is the school method for solving equations, plus row swaps for stability.
- We never compute the inverse directly, because solving the system is faster and more accurate.
- **Singular case:** if a column never changes, or there are fewer rows than weights, there is no inverse. The app says why and uses gradient descent instead.

### 4.4 Method B: gradient descent (`gradientDescent` in `backend/model.js`)
- Start with all weights at 0.
- Error (loss) = the average of (prediction − real)².
- Each step: compute the slope of the error for each weight, then move each weight a little downhill. **w ← w − α · slope**, with step size α = 0.3.
- Stop when the error stops changing (change < 10⁻¹⁶).
- **Feature scaling:** before training, each column is changed to mean 0 and spread 1. Without this, log2(storage) is about 8 while brand columns are 0 or 1, so one step size cannot suit every weight. After training, the weights are converted back to the original units so we can compare them with Method A.
- With scaling it takes **764 steps**. Without scaling (step size 0.01) it does not finish in **1,000 steps**.

### 4.5 Comparison (`compare`)
- For every weight: exact value, gradient descent value, and the gap.
- Both also show R² (0.858, so 85.8% of the price variation is explained) and typical error (about ₹7,800).
- "Agree" means the largest gap is below 0.001.

### 4.6 Estimate (`estimate`)
- Price = e^(weights · phone numbers).
- Likely range = e^(prediction ± 1.96 × residual spread). This covers about 95% of similar sales.
- **Offer verdict:** more than 10% below = Too low, more than 10% above = Above market, otherwise Fair.
- **Warnings:** age or storage outside the training data widens the range and shows "low confidence". An unknown brand uses the average brand effect. No price when new uses a typical phone (₹26,499).
- **Real quote:** when the data has the shop's "pays up to" quote for the exact phone and storage, the price starts from that quote. The model's condition effect still applies, and the quote is the top of the range (`anchorToQuote`).

### 4.7 Unseen-phone test (`holdout`)
- Shuffle the sales with a fixed seed. Put 20% aside (1,263 prices) and learn only from the other 80% (5,051).
- Predict the 1,263 hidden prices and compare with their real prices.
- Result: **average error 18.1%**, R² 0.853 on hidden prices vs 0.858 on seen ones. The two numbers are close, so the model did not just memorise its data (no "overfitting").
- Without the price when new, the error was 30.6%. Then a Galaxy A05 and a Galaxy S24 Ultra looked the same to the model.
- Needs at least 20 clean rows. With fewer, the panel says the test is not fair.

### 4.8 Error bowl (`lossSlice`)
- The error depends on all 16 weights. We cannot draw 16 dimensions, so we take a **2-D slice**: keep 14 weights at the exact answer, and vary only the age weight and the storage weight.
- For each of 64×44 grid points we compute the error and colour it (bright = low).
- Speed trick: the error is a quadratic, so we expand it into 6 averages once. Then each grid point costs a few multiplications.
- The sand path is the real (age, storage) weights at each gradient descent step, starting from 0.
- **Why it is a bowl:** the error is a sum of squares, so it is a quadratic function of the weights. A quadratic like this has exactly one lowest point. That is why both methods must meet.

---

## 5. Frontend (UI)

- **Plain HTML, CSS and JavaScript.** No React, no build step, no packages. Open the page and it runs.
- **Two folders, 9 files.** All the styles are in one file and all the main page code is in one file. Each file is split into numbered parts with a comment at the top that lists them.

| File | What it holds |
|---|---|
| `backend/sales.js` | 6,314 real prices from Cashify: shop sell quotes and refurbished listings, with the price when new |
| `backend/update_prices.py` | Gets fresh refurbished prices and sell quotes from Cashify and rewrites `sales.js`. Run: `python backend/update_prices.py` |
| `backend/data.js` | The CSV reader, the messy sample file, and how a phone becomes a row of numbers |
| `backend/model.js` | The maths: both methods, the agree check, the fair price and verdict, the hidden-sales test, the error bowl |
| `frontend/index.html` | Every section of the page, top to bottom |
| `frontend/deep.html` | The Deep check page |
| `frontend/style.css` | All the styles for both pages, in 5 parts: base (colours, fonts, buttons, top bar), sections, price checker, the maths, Deep check |
| `frontend/app.js` | All the code for the main page, in 5 parts: site (helpers, hero, questions, start), motion (theme switch, everything that moves), checker (dropdowns, form, result card, copy button), maths (training both methods, upload box, chart helper), panels (past sales chart, what the model learned, error bowl, hidden-sales test) |
| `frontend/deep.js` | The code for the Deep check page: pick a phone, answer questions step by step, get a closer price. It is a separate file because it is a separate page |

- **Load order:** the backend files load first, then the frontend files. `app.js` starts everything once all files have loaded.
- **"Backend" here means the maths.** It still runs in the browser, so there is no server to set up.

### The look

- **Colours:** dark mode is black (#000000), greys and branding orange (#E85002), with sand (#D9C3AB) for gradient descent. Light mode is paper (#F3F4F5), stone (#D6D6D5), gray (#949492) and navy (#1D2846). The three How it works cards each get their own colour.
- **Fonts:** **Plus Jakarta Sans** for headings, in sentence case. **Inter** for text. **Geist Mono** for prices, percentages and maths. All numbers use equal-width digits, so they line up.
- **Hero:** a soft orange light from the top (navy in light mode) and a faint grid.
- **Brand strip:** big brand names sliding past.
- **How it works:** three cards that stack as you scroll. The last one flips to ink for contrast.
- **Closing block:** the branding gradient: black, red, orange, sand (navy to gray in light mode). The footer ends with a quiet "fairo" in the line colour.
- **Mouse:** no cursor effects. The page uses the normal cursor and nothing follows the mouse.
- **Kept from before:** the product shot that tilts flat as you scroll, headings that rise word by word, and the counting price.
- **Speed:** no loading screen. Only cheap properties (transform and opacity) are animated, and anything off screen does not move.
- **Reduce motion:** with this setting on, the brand strip, tilting and card stacking are off.

### How we chose it

We wanted it to look like a careful finance product, not a template. So we took cues from Linear, Stripe and Apple: neutral surfaces, one accent colour, strong type, thin lines and very little decoration.

### Other parts

- **Two themes:** every colour is a CSS variable at the top of `style.css`. `<html data-theme="light">` picks the set. The first visit follows the computer setting and the choice is saved. A tiny script in `<head>` sets it before the page draws.
- **Price checker:** four big fields in one row, our own dropdown with full keyboard support, the age slider, then the result card with the verdict and "What to do".
- **Charts** are drawn by hand as SVG (function `chart` in `app.js`, part 4). The error bowl is drawn on a canvas.
- **Animation trick:** gradient descent finishes in a few milliseconds. We save every step and replay them over 2.2 seconds.
- **Saved data:** an uploaded CSV stays in localStorage until you press **Reset**.
- **Accessibility:** focus rings, labelled controls, a proper list box for the dropdowns, and reduced motion respected.

## 6. Backend

**There is no backend, on purpose.** All maths runs in the browser in plain JavaScript (`backend/data.js` and `backend/model.js`).
- Why: no server to crash and no network delay during the demo. It also works offline after the page loads.
- If asked "Is that a real app?": "Yes. The same maths can move to a server in a few minutes. For 200–10,000 rows the browser solves it in milliseconds."

## 7. Error handling (rubric point 2)

| Problem | What the app does |
|---|---|
| Empty file / header only | Clear message, keeps the old data |
| Missing column | Says which column is missing and which columns it found |
| Missing price, text in a number column, negative price | Skips that row and shows its line number and reason |
| Age outside 0–15, unknown condition ("Mint"), missing brand | Skips the row with the reason |
| Unquoted comma (41,500) | Detects the extra column and skips the row |
| File not CSV, or bigger than 2 MB | Refuses it with a message |
| Too few rows / constant column | Normal equation says why it cannot solve; gradient descent still runs |
| Phone outside the data range | Estimate with a "low confidence" warning and a wider range |
| Unknown brand | Uses the average brand effect, with a note |

## 8. Likely questions and short answers

- **"Why two methods?"** "One is exact maths, one is step-by-step learning. They work in completely different ways. If both give the same weights, the formula is not a bug."
- **"When would you use gradient descent instead of the normal equation?"** "When there are very many features. The normal equation costs about d³ for d features, so with thousands of features gradient descent is cheaper. Also when XᵀX has no inverse."
- **"Is your data real?"** "Yes. 6,314 real prices from Cashify, read on 3 December 2026: 1,239 quotes of what the shop pays, and 5,075 refurbished listings. Each has the model, brand, storage, condition, price when new, and the announcement date for its age. Upload any other CSV and the same pipeline runs."
- **"How accurate is it?"** "On prices it never saw, it is 18.1% off on average. R² is 0.85."
- **"Did you train a machine learning model?"** "Yes. It is supervised machine learning: linear regression, trained live in the browser on 6,314 real prices. We train it two independent ways and check that they agree. No outside service or pre-trained model is used."
- **"Why not a neural network?"** "The task asks for a formula you can explain. Our formula reads in plain words: −4% per year, +7% per storage doubling, and shops pay about 32% less than they charge."
- **"How do you know it is not overfitting?"** "We hide 20% of the data and test on it. Error on hidden prices (R² 0.853) is close to error on seen ones (0.858)."
- **"Why is the error surface a bowl?"** "The error is a sum of squared differences, so it is quadratic in the weights. A quadratic bowl has one lowest point, so both methods must reach the same answer."
- **"Why does the price show before I press Train?"** "When the page opens, both methods fit the model once. That takes a few milliseconds. The Train button in the maths section runs the same training again, slowly, so you can watch it."
- **"How does dark mode work?"** "Every colour is a CSS variable. One attribute on the page, data-theme, picks the light or dark set. A small script sets it before the page paints, so there is no flash."
- **"What did you find hardest?"** "Making gradient descent match the exact method to 6 decimal places. Scaling, then converting the weights back to original units, was the key."

## 9. Phases

- **Phase 1 (done):** full working flow: data → both methods → compare → fair price + verdict.
- **Phase 2 (done):** test on unseen phones, error-bowl view with the gradient descent path, copyable result, mobile layout check.
- **UI pass (done):** new palette, new fonts, calm product look, bigger body text, themed selection and scrollbars, SVG icons, logo favicon.
- **Redesign (done):** seller-first page like Cashify and apple.com, light and dark themes, dropdown price checker with instant price, How it works section, maths moved to its own section.
- **Checker layout (done):** one-row form with a big two-part answer below, picked from three options. Rolling price digits.
- **Phase 3 (Day 2 morning):** deploy to a public link, final demo script.

## 10. How to run it

Easiest: double-click `fairo/frontend/index.html`. It opens in the browser and works.

Or run a small local server with Python:
```
cd C:\Users\brgma\Desktop\hackathon\fairo
python -m http.server 3300
```
Then open http://localhost:3300/frontend/.

To check the maths in the terminal (needs Node), from the `fairo` folder:
```
node -e "const m=require('./backend/model.js');const d=buildDataset(parseCsv(require('./backend/sales.js').REAL_SALES_CSV).rows);console.log(m.compare(m.fitNormal(d),m.fitGD(d),d.featureNames).agree)"
```
It prints `true`: both methods agree.

The old Next.js version was moved out of this folder to `Desktop\priceproof-old-backup`.

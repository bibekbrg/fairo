# Learn Fairo, step by step

Read this first. It explains the whole project in plain words.
You need only Python, JavaScript, HTML and CSS. There is no React and no framework.

Read time: about 15 minutes.

**Prefer to watch?** `fairo/learn.html` is a guided walkthrough. A voice reads each step, and the real website is shown with the part being explained outlined. It needs a small local server:

```
cd fairo
python -m http.server 3210
```

Then open http://localhost:3210/learn.html and press **Play**.

---

## 1. What the site does

A person has a used phone. A shop offers a price.
Fairo says if that offer is fair.

1. The person picks the phone, the storage and the condition.
2. They type the offer.
3. Fairo shows a fair price and a verdict: **Too low**, **Fair** or **Above market**.

The **Deep check** page asks more questions (screen cracks, battery, box) and gives a closer price.

---

## 2. The big picture

There are 3 steps. Data goes in, a formula is learned, the page shows the answer.

```
  sales.js            model.js               app.js  +  index.html
  6,314 real prices → learns a formula   →  shows the price on the page
  (the data)          (the maths)            (the website)
```

All 3 steps run **in the browser**. There is no server and no database.
When the page opens, it learns the formula again from the data. This takes less than a second.

---

## 3. The files (only 9)

```
fairo/
  backend/                 the data and the maths
    sales.js               6,314 real phone prices (one long CSV text)
    update_prices.py       Python: gets fresh prices from the web, rewrites sales.js
    data.js                reads the CSV and turns each phone into numbers
    model.js               the maths: learns the formula, gives a price
  frontend/                what you see
    index.html             the main page
    deep.html              the Deep check page
    style.css              ALL the styles, for both pages
    app.js                 ALL the code for the main page
    deep.js                the code for the Deep check page
```

`style.css` and `app.js` are long. Each one has a list of parts at the top.
Search for **PART** to jump from part to part.

| app.js part | What it does |
|---|---|
| PART 1: site | Helpers, the hero, the questions, and **the start** |
| PART 2: motion | The theme switch and the animations |
| PART 3: checker | The "Check my phone" form and the result card |
| PART 4: maths | The "Train" button and the charts |
| PART 5: panels | More charts: past sales, what the model learned, the error test |

---

## 4. The data

Open `backend/sales.js`. It is a CSV inside a JavaScript string. Each line is one phone price. This line says: a shop pays ₹52,800 for an iPhone 16, 128 GB, in top condition. It cost ₹89,900 new.

```
brand,model,announced,age_years,storage_gb,condition,price_inr,new_price_inr,kind
Apple,Apple iPhone 16,9-Sep-24,2.2,128,Excellent,52800,89900,sell
```

- **kind = sell**: what a shop pays you for the phone. 1,239 rows.
- **kind = refurb**: what a shop sells a repaired phone for. 5,075 rows.

The shop sells for more than it pays. The model learns that gap (see the `shop_pays` number below).

`update_prices.py` makes this file. Run it to get new prices (it takes about 15 minutes):

```
python backend/update_prices.py
```

---

## 5. The maths, in plain words

### The idea

The price of a used phone depends on a few things:
- how old it is,
- how much storage it has,
- the brand,
- the condition,
- the price when it was new,
- whether a shop is buying or selling.

We give each thing a **weight** (a number). The formula adds them up:

```
log(price) = w0 + w1 × age + w2 × storage + w3 × (is Samsung) + ... + w15 × (shop buys)
```

This is called **linear regression**. The model's only job is to find good weights.

### Why log(price)?

Phones lose value by a **percent**, not by a fixed amount.
A ₹1,00,000 phone and a ₹10,000 phone both lose about the same percent each year.
With `log(price)`, each weight becomes a percent change. For example:

- age: about **−4% per year**
- storage: about **+7% each time it doubles**
- shop buys (not sells): about **−32%**

### How a phone becomes numbers

`encodeRow` in `data.js` does this. A phone becomes a list of 16 numbers:

```js
// Apple iPhone 16, 128 GB, Good, 2.2 years old, ₹89,900 new, shop buys
[1, 2.2, 7, 0,0,0,0,0,0,0,0,0, 1, 0, 11.41, 1]
//  ^age ^log2(128)  ^brand: 9 zeros = Apple   ^Good ^Fair  ^log(new price)  ^shop buys
```

- Brand and condition become 0 or 1 ("is it Samsung? 0 = no, 1 = yes").
- Apple and "Excellent" are the base. They are all zeros.

In Python it would look like this:

```python
row = [1, age, math.log2(storage)] + [1 if b == brand else 0 for b in brands] + ...
```

### Two ways to find the weights

The site finds the weights in two ways and checks that they agree.

**1. Normal equation** (`fitNormal` in `model.js`)
- One exact calculation. It solves for the best weights in one go.
- Think: you solve `2x = 10` and get `x = 5` at once.

**2. Gradient descent** (`gradientDescent` in `model.js`)
- Start with all weights at 0. Check the error. Move each weight a small step in the direction that makes the error smaller. Repeat.
- Think: you walk down a hill in fog, one step at a time, always downhill.
- It takes about 764 steps here.

Both give the same weights (they differ by less than 0.000002). This shows the maths is correct.
The "Train" button on the page replays these steps as an animation.

### Is it any good?

`holdout` in `model.js` tests it fairly:
- Hide 20% of the phones (1,263 rows).
- Learn from the other 80%.
- Guess the hidden prices and compare.

Result: on average the guess is **18.1% off**. R² is **0.85** (1.0 would be perfect).

---

## 6. Follow one click

What happens from page load to the price on the screen:

1. **The browser loads the files** in this order: `data.js`, `model.js`, `sales.js`, then `app.js`.
2. **The start** (`app.js`, PART 1, the `DOMContentLoaded` block) sets up the theme, the animations, the form and the charts. Then it calls `setData(...)`.
3. **`setData`** reads the data and learns the formula:
   - `buildDataset` turns every row into 16 numbers.
   - `fitNormal` and `fitGD` find the weights.
   - Then it draws every part of the page.
4. **You pick a phone and type an offer.** `renderChecker` (PART 3) runs.
5. **`estimate`** (`model.js`) puts your phone into the formula and gets the price.
   - The range comes from how far off the formula usually is.
   - If a real shop quote exists for that exact phone, `anchorToQuote` uses it.
6. **`offerVerdict`** (`model.js`) compares the offer with the price:
   - more than 10% below → **Too low**
   - more than 10% above → **Above market**
   - else → **Fair**

The Deep check page (`deep.js`) uses the same `estimate`. Then each problem takes a fixed percent off.
These percents are rules of thumb (a cracked screen is −30%). They are not learned from data. The page says so.

---

## 7. "I want to change ..." → go here

| I want to change | Go to |
|---|---|
| A colour | `style.css`, PART 1, the top. Each colour is a variable such as `--bad` or `--panel`. Both themes are there. |
| Text on the main page | `index.html` |
| Text on the Deep check page | `deep.js` (the page is built from JavaScript) |
| The words "Too low", "Fair", "Above market" | `offerVerdict` in `model.js`. Also the `TONE` list in `app.js` PART 1 |
| The 10% line between Fair and Too low | `offerVerdict` in `model.js` |
| How much a crack or a bad battery takes off | The rule lists at the top of `deep.js` |
| The phone prices | Run `update_prices.py` |
| Animations | `app.js`, PART 2 |

---

## 8. Say it in 30 seconds

> "Shops often offer too little for used phones. We took 6,314 real resale prices.
> The browser learns a formula from them: price depends on age, storage, brand, condition and the new price.
> We solve it two ways, an exact equation and gradient descent, and they agree.
> On phones it never saw, it is 18% off on average.
> You type your offer, and it tells you if the offer is too low."

---

## 9. Words

| Word | Meaning |
|---|---|
| Feature | One input to the formula, such as age |
| Weight | The number the model learns for each feature |
| Linear regression | A formula that adds up feature × weight |
| Normal equation | Gets the best weights in one exact calculation |
| Gradient descent | Gets the best weights by many small steps downhill |
| Learning rate | How big each gradient descent step is |
| Loss / error | How far the guesses are from the real prices |
| Holdout test | Hide some data, learn from the rest, then test on the hidden part |
| MAPE | Average error in percent (ours: 18.1%) |
| R² | How much of the price the formula explains. 1 = all of it. Ours: 0.85 |
| Dummy (0/1) | A yes/no feature, such as "is it Samsung?" |

For every detail, read `GUIDE.md`.

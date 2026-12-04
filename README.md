# Fairo

**Is that phone offer fair?** Fairo tells you what your used phone is really worth, and whether the offer you got is fair.

**Try it:** https://bibekbrg.github.io/fairo/

**Watch the 75-second film (with music and a narrator):** https://bibekbrg.github.io/fairo/fairo/promo.html

Built by Team Alpha Coders for the FAST Batch Entrance Hackathon, problem statement 9.

## What it does

1. Pick your phone model (search "s25 ultra"), storage and condition. Not in the list? Pick "Other phone…" and type its price when new.
   For a closer price, open **Deep check** (top right). It asks about calls, screen, faults and extras, step by step.
2. Type the offer a shop gave you.
3. Fairo shows the fair price, the usual price range, and a verdict: **Too low**, **Fair** or **Above market**, with what to do next.

Example: an iPhone 16, 128 GB, good condition, offered ₹24,000. Fair price to sell: ₹50,896. Verdict: Too low. Ask for at least ₹32,632.

## How it works

- Fairo learns a price formula from 6,314 real prices from Cashify (December 2026): 1,239 quotes of what the shop pays you, and 5,075 refurbished listings. They cover 1,000 models from 10 brands: Apple, Google, Motorola, Nothing, OnePlus, Oppo, Realme, Samsung, Vivo and Xiaomi.
- The price shown is what a shop should pay you. The model learns that shops pay about 32% less than they charge for a refurbished phone.
- When the shop's real quote for your exact phone is known, the price starts from it.
- It finds the formula **two different ways**: the normal equation (exact maths, one step) and gradient descent (small downhill steps).
- Both give the same answer, to about 1 in a million.
- It uses brand, age, storage, condition and the price when new. A listed phone's age comes from its launch date.
- It is tested on 1,263 prices it never saw: 18.1% average error (R² 0.85).
- It handles messy data files. Bad rows are skipped, each with a reason.

## Run it

Double-click `fairo/frontend/index.html`. That's it.

Or with Python:

```
cd fairo
python -m http.server 3300
```

Then open http://localhost:3300/frontend/.

## Get fresh prices

From the `fairo` folder:

```
python backend/update_prices.py
```

It reads every phone and its sell quote on Cashify (about 15 minutes) and rewrites `backend/sales.js`. New models and brands show up in the picker by themselves.

## Files

```
index.html          opens the site (GitHub Pages starts here)
fairo/
  frontend/
    index.html      the main page
    deep.html       the Deep check page
    style.css       all the styles for both pages
    app.js          all the code for the main page
    deep.js         the code for the Deep check page
  backend/
    data.js         CSV reader, checks each row, turns a phone into numbers
    model.js        the maths: both methods, fair price, tests
    sales.js        6,314 real Cashify prices
    update_prices.py  gets fresh prices from Cashify
  promo.html        the 75-second film, with music and a voice
  voice.js          the film's narrator: one recorded voice track
Fairo-pitch.pdf     the pitch deck
Fairo-viva.pdf      viva guide: the ideas, every function, every formula, likely questions
```

## Built with

Plain HTML, CSS and JavaScript. No frameworks and no build step. All the maths runs in your browser, so your data never leaves your device.

# backend/update_prices.py
# Gets fresh refurbished phone prices from Cashify and rewrites backend/sales.js.
# Run from the fairo folder:  python backend/update_prices.py
# Takes a few minutes. Needs only Python, no packages.

import json, re, statistics, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime
from pathlib import Path

# Brand name on the page, from the first word of the Cashify link.
BRANDS = {
    "apple": "Apple", "samsung": "Samsung", "google": "Google", "oneplus": "OnePlus",
    "xiaomi": "Xiaomi", "redmi": "Xiaomi", "poco": "Xiaomi", "mi": "Xiaomi",
    "realme": "Realme", "vivo": "Vivo", "iqoo": "Vivo", "oppo": "Oppo",
    "motorola": "Motorola", "nothing": "Nothing",
}
NOT_PHONES = re.compile(r"-(tab|pad|watch|buds|book)\b")
SITEMAPS = [f"https://smp.cashify.in/uzi1/cashify/refurbished/product-{i}.xml" for i in range(6)]
PAGE = "https://www.cashify.in/buy-refurbished-mobile-phones/renewed-"
SELL_PAGE = "https://www.cashify.in/sell-old-mobile-phone/used-"
HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36"}
OUT = Path(__file__).with_name("sales.js")
TODAY = date.today()


def get(url):
    for tries in range(3):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            return urllib.request.urlopen(req, timeout=40).read().decode("utf-8", "replace")
        except Exception:
            time.sleep(2 + tries * 3)
    return ""


def phone_links():
    slugs = set()
    for url in SITEMAPS:
        slugs.update(re.findall(r"renewed-([a-zA-Z0-9-]+)</loc>", get(url)))
    return sorted(s for s in slugs if s.split("-")[0] in BRANDS and not NOT_PHONES.search(s))


def read_model(slug):
    html = get(PAGE + slug)
    offers = []

    def walk(o):
        if isinstance(o, list):
            for x in o: walk(x)
            return
        if not isinstance(o, dict):
            return
        if o.get("@type") == "Product" and o.get("description") and o.get("offers"):
            d = o["description"]
            cond = re.search(r"\b(Fair|Good|Superb)\b", d)
            size = re.search(r"/\s*(\d+)\s*(GB|TB)", d) or re.search(r"(?:Fair|Good|Superb)\s*,\s*(\d+)\s*(GB|TB)", d)
            off = o["offers"][0] if isinstance(o["offers"], list) else o["offers"]
            specs = off.get("priceSpecification") or []
            specs = specs if isinstance(specs, list) else [specs]
            lst = next((p for p in specs if "ListPrice" in str(p.get("priceType", ""))), None)
            if cond and size and off.get("price"):
                offers.append({
                    "model": o.get("name", "").split(" - Refurbished")[0].strip(),
                    "cond": "Excellent" if cond[1] == "Superb" else cond[1],
                    "storage": int(size[1]) * (1024 if size[2] == "TB" else 1),
                    "price": float(off["price"]),
                    "list": float(lst["price"]) if lst and lst.get("price") else None,
                })
        for v in o.values():
            walk(v)

    for block in re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', html, re.S):
        try:
            walk(json.loads(block))
        except ValueError:
            pass
    when = re.search(r"Announced On[^0-9]{0,200}?(\d{1,2}-[A-Za-z]{3}-\d{2})", html)
    return slug, (when[1] if when else None), offers


# What the shop pays you: the "get up to" quote for each RAM/storage version of one phone.
def read_sell(slug, model):
    html = get(SELL_PAGE + slug)
    found = {}
    for full, name, price in re.findall(
            r'\\"productName\\":\\"([^"\\]+)\\"[^{}]*?\\"productCommonName\\":\\"([^"\\]+)\\"[^{}]*?\\"getUpTo\\":(\d+)', html):
        # The full name ends with the version, e.g. "Apple iPhone 16 (8 GB/128 GB)".
        size = re.search(r"/\s*(\d+)\s*(GB|TB)\s*\)", full) or re.search(r"\(\s*(\d+)\s*(GB|TB)\s*\)", full)
        if name.lower() != model.lower() or not size or int(price) <= 0:
            continue
        found.setdefault(int(size[1]) * (1024 if size[2] == "TB" else 1), []).append(int(price))
    return {gb: int(statistics.median(v)) for gb, v in found.items()}


def main():
    slugs = phone_links()
    print(f"{len(slugs)} phone models found. Reading prices...")
    if not slugs:
        sys.exit("Could not reach Cashify. sales.js was not changed.")

    groups = {}
    models = {}  # link -> (model name, announced, age, brand)
    with ThreadPoolExecutor(4) as pool:
        for n, (slug, announced, offers) in enumerate(pool.map(read_model, slugs), 1):
            if n % 50 == 0:
                print(f"  {n}/{len(slugs)}")
            if not announced or not offers:
                continue
            age = (TODAY - datetime.strptime(announced, "%d-%b-%y").date()).days / 365.25
            models[slug] = (offers[0]["model"], announced, round(age, 1), BRANDS[slug.split("-")[0]])
            for o in offers:
                key = (o["model"], o["cond"], o["storage"])
                g = groups.setdefault(key, {"brand": BRANDS[slug.split("-")[0]], "announced": announced,
                                            "age": round(age, 1), "prices": [], "lists": []})
                g["prices"].append(o["price"])
                if o["list"]:
                    g["lists"].append(o["list"])

    # Price when new: the middle list price for each model and storage.
    lists = {}
    for (model, cond, storage), g in groups.items():
        if g["lists"]:
            lists.setdefault((model, storage), []).append(max(g["lists"]))
    new_price = {k: int(statistics.median(v)) for k, v in lists.items()}

    print(f"Reading what the shop pays for {len(models)} phones...")
    sell = {}
    with ThreadPoolExecutor(4) as pool:
        slugs_done = list(models)
        for n, quotes in enumerate(pool.map(lambda s: read_sell(s, models[s][0]), slugs_done), 1):
            if n % 100 == 0:
                print(f"  {n}/{len(slugs_done)}")
            name, announced, age, brand = models[slugs_done[n - 1]]
            for storage, price in quotes.items():
                sell[(name, storage)] = (brand, announced, age, price)

    def line(brand, model, announced, age, storage, cond, price, kind):
        name = model.replace('"', "'").replace("`", "'").replace("$", "")
        name = f'"{name}"' if "," in name else name
        return f"{brand},{name},{announced},{age},{storage},{cond},{price},{new_price[(model, storage)]},{kind}"

    rows = []
    for (model, storage), (brand, announced, age, price) in sorted(sell.items(), key=lambda kv: (kv[1][0], kv[0])):
        if price >= 500 and 0.1 <= age <= 8 and storage >= 16 and (model, storage) in new_price:
            rows.append(line(brand, model, announced, age, storage, "Excellent", price, "sell"))
    sold = len(rows)
    for (model, cond, storage), g in sorted(groups.items(), key=lambda kv: (kv[1]["brand"], kv[0])):
        price = int(statistics.median(g["prices"]))
        if price < 1000 or not (0.1 <= g["age"] <= 8) or storage < 16 or (model, storage) not in new_price:
            continue
        rows.append(line(g["brand"], model, g["announced"], g["age"], storage, cond, price, "refurb"))

    if len(rows) < 500:
        sys.exit(f"Only {len(rows)} rows came back. sales.js was not changed.")

    day = f"{TODAY.day} {TODAY:%B %Y}"
    brands = sorted({r.split(",")[0] for r in rows})
    OUT.write_text(f"""// backend/sales.js
// Real used-phone prices from Cashify (cashify.in), read on {day}: {len(rows)} rows.
// kind "sell": what Cashify pays you for a phone in top condition ("get up to"). {sold} rows.
// kind "refurb": what Cashify sells a refurbished phone for. {len(rows) - sold} rows.
// Made by backend/update_prices.py. Run it again to refresh the prices.
// Brands: {", ".join(brands)}.
// One row per model, condition and storage. When colours had different prices, the middle price is used.
// Age is the time from the phone's announcement date (shown on Cashify) to {day}.
// new_price_inr is Cashify's "list price" for that model and storage (the price new).
// Cashify's "Superb" grade is called "Excellent" here. Left out: phones older than 8 years, under 16 GB, or under ₹1,000.

const REAL_SALES_CSV = `brand,model,announced,age_years,storage_gb,condition,price_inr,new_price_inr,kind
{chr(10).join(rows)}
`;

if (typeof module !== "undefined") module.exports = {{ REAL_SALES_CSV }};
""", encoding="utf-8")
    print(f"Saved {len(rows)} rows ({sold} shop quotes), {len({r.split(',')[1] for r in rows})} models, brands: {', '.join(brands)}.")


if __name__ == "__main__":
    main()

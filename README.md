# Grain & Finish

Honest comparisons of premium wood finishes, built for Tom Nobles of Fiddes USA by Gabriel Galloway and Gavin Sandner.

## What the site is and who it's for

Grain & Finish compares wood finishes brand by brand and helps people choose the right type of finish for a project. It is written for higher-end do-it-yourselfers and handymen who finish wood themselves and want a second opinion before they buy.

The site makes the case for hard wax oil over polyurethane, and it recommends Fiddes products where the evidence supports it. It also says plainly when a competitor is better. Every number on the site comes from a named source (a maker's page, a data sheet, a retailer listing or an independent test) and links to it.

The site has six pages:

| Page | What it does |
|---|---|
| Home (`index.html`) | Says what the site is and offers three paths: full comparison, "which finish should I use?", and the quick best brand. |
| Which Finish Should I Use? (`which-finish.html`) | A picker ("What are you finishing?") that shows the finish types that suit the project, including types Fiddes doesn't sell, such as polyurethane. |
| Compare (`compare.html?finish=<id>`) | The full brand-by-brand comparison for one finish type: 15 criteria, a winner (or tie, N/A, or "not enough data") for each, and a Best Overall. |
| Best Brands (`best-brands.html?finish=<id>`) | The short answer: the Best Overall brand for one finish type and why. |
| Why Hard Wax Oil? (`why-hard-wax-oil.html`) | The case for hard wax oil over polyurethane, with a short, honest "when poly might make sense" section. |
| About (`about.html`) | Who made the site, the Fiddes USA connection, and every source used. |

Five finish types are compared: Hard Wax Oil, Wax Polish, Danish Oil (id `penetrating-oil`), Exterior Wood Oil and Shellac.

## How to view it

**Live site:** https://gabrielmgalloway.github.io/Final-Project/ (GitHub Pages, built from the `main` branch; changes show up a minute or two after they are merged).

To view it on your own computer, the pages need a small local web server, because they load their content from data files. Opening `index.html` by double-clicking won't work. From the project folder, run:

```bash
python3 -m http.server
```

Then open http://localhost:8000 in a browser.

## How to update content

You never need to edit the HTML or JavaScript to change what the site says. **All text, products, prices and verdicts live in four files in the `data` folder.** They are JSON files: plain text with a strict layout. Open them in any text editor (on GitHub you can click the file, then the pencil icon).

| To change… | Edit this file |
|---|---|
| Site name, menu, footer, home page text, "How we pick winners", the disclosure line, About page text, "Last updated" date | `data/site.json` |
| The finish types on the Which Finish page (what each is, pros and cons, price range, which picker options show it) | `data/finishes.json` |
| The 15 comparison criteria (names and short explanations) | `data/criteria.json` |
| Products, prices, specs, winners and Best Overall | `data/products.json` |

### JSON rules that trip people up

- Text goes in straight double quotes: `"like this"`. A quote mark inside text needs a backslash: `"called it \"easy\""`.
- Items in a list or object are separated by commas, but **there is no comma after the last item**.
- `null` (no quotes) means "no value". `true` and `false` have no quotes either.
- After saving, check the file at https://jsonlint.com (paste it in). If one comma is wrong, the page that uses the file shows a "could not load" message instead of the content, and the rest of the site keeps working.

### Example 1: update a price

Prices are in `data/products.json`, under `"products"`, then the product's id, then `"specs"`, then `"cost"`. Fiddes Supreme Wax Polish looks like this:

```json
"cost": {
  "value": "$17.50 per 400 ml and $98.50 per 5 L; about $0.25 per sq ft per coat ...",
  "unit": null,
  "source": "https://fiddesusa.com/shop/wood-finishes/wax/supreme-wax-polish/",
  "verified": true
}
```

1. Change the text in `"value"`.
2. Put the page where you checked the price in `"source"`.
3. Set `"verified": true` only once you have checked the value against that page. A value with `"verified": false` shows a "Not verified yet" label on the site.
4. If the maker doesn't publish a figure, use `"value": null`; the site shows "Not published".
5. If a cheaper or dearer price changes who wins the Cost criterion, update the verdict too (see Example 3).

### Example 2: add a product

1. In `data/products.json`, under `"products"`, copy an existing product block (from its id line to its closing `}`) and paste it after it, with a comma between the two.
2. Give it a new id in lowercase with hyphens (for example `"minwax-antique-oil"`), and fill in `"brand"`, `"name"` and `"productUrl"` (the maker's official product page; for Fiddes, the Fiddes USA page).
3. Fill in each of the 15 specs, each with its `"source"`, or `null` if it isn't published.
4. Add the new id to the `"products"` list of its category (near the top of the file, under `"categories"`), for example `["fiddes-danish-oil", "rustins-danish-oil", "watco-danish-oil", "minwax-antique-oil"]`.

The product then appears on the Compare page, in the table and in every criterion, with no other change. Then review the verdicts (Example 3), because a new product can change who wins.

### Example 3: change a verdict or Best Overall

Each category in `data/products.json` has `"verdicts"`, one per criterion:

```json
"odor": {
  "winner": "fiddes-supreme-wax-polish",
  "explanation": "Briwax Original is 60–90% toluene ..."
}
```

`"winner"` is a product id, `"tie"`, `"n/a"` (doesn't apply to this type of product), or `null` (shown as "Not enough data": the makers don't publish the figure or no test exists). Write 2–4 sentences in `"explanation"` that say why, using only sourced facts.

`"bestOverall"` names the product that wins the most criteria. Ties and "n/a" count for nobody. If two products win the same number, the one that wins Cost gets it; if Cost has no winner, it's a tie and `"productId"` is `null`. Update `"reason"` and `"summary"` to match.

### Example 4: change the "Last updated" date

In `data/site.json`, change the first `"lastUpdated"` line (near the top), for example `"lastUpdated": "2027-01-15"`. Leave the second one (`"Last updated: {date}"`, under `"labels"`) as it is: it is the wording around the date.

### Example 5: add the Fiddes USA disclosure

In `data/site.json`, put the wording in `"disclosure": ""`, between the quotes. It then shows in the footer of every page and on the About page. While it is empty, both stay hidden.

### Honesty rules (please keep them)

- Never type a spec, price, rating or review that you haven't seen in a source, and always give the source link.
- If a competitor is better on a criterion, the site says so, the same way it would for Fiddes.
- Review summaries are short paraphrases of real public reviews, with links. No long copied passages.

## Folder structure

```
index.html            Home
which-finish.html     Which Finish Should I Use?
compare.html          Full comparison (one page, filled in for the chosen finish type)
best-brands.html      Quick verdict / Best Brands
why-hard-wax-oil.html Why Hard Wax Oil?
about.html            About
css/
  styles.css          colors, fonts, layout and the shared page styles
  compare.css         styles for Compare and Best Brands
js/
  data.js             loads the data files; small helpers
  layout.js           top bar, sidebar, mobile menu, footer and shared pieces
  home.js, which-finish.js, compare.js, best-brands.js,
  why-hard-wax-oil.js, about.js    one script per page
data/
  site.json           site-wide text and page text
  finishes.json       the 9 finish types on the Which Finish page
  criteria.json       the 15 comparison criteria
  comparison-pages.json  text for the Compare and Best Brands pages
  products.json       categories, products, specs, verdicts, Best Overall
images/
  placeholders/       (empty: placeholder cards are drawn in CSS)
  products/           real product photos, when we have them
research/             the team's research notes and verification records
CLAUDE.md             the project spec and working notes for Claude Code
```

## Images still needed

The site has no photos yet. Each product shows a placeholder card (4:3, brand and product name). Competitor product photos must not be downloaded or hotlinked; they need permission or our own photos.

Real photos would go in `images/products/`, named `<brand>-<product>.jpg` in lowercase with hyphens:

| Finish type | Photos needed |
|---|---|
| Hard Wax Oil | `fiddes-hard-wax-oil.jpg`, `osmo-polyx-oil-high-solid.jpg`, `rubio-monocoat-oil-plus-2c.jpg` |
| Wax Polish | `fiddes-supreme-wax-polish.jpg`, `briwax-original.jpg` |
| Danish Oil | `fiddes-danish-oil.jpg`, `rustins-danish-oil.jpg`, `watco-danish-oil.jpg` |
| Exterior Wood Oil | `fiddes-exterior-high-build-wood-oil.jpg`, `rubio-monocoat-hybrid-wood-protector.jpg`, `osmo-uv-protection-oil-extra.jpg`, `osmo-decking-oil.jpg`, `osmo-anti-slip-decking-oil.jpg` |
| Shellac | `fiddes-transparent-polish.jpg`, `zinsser-bulls-eye-shellac.jpg`, `liberon-easy-french-polish.jpg`, `liberon-button-polish.jpg`, `liberon-garnet-polish.jpg`, `liberon-black-polish.jpg`, `liberon-special-pale-french-polish.jpg` |
| Use-case photos (from Tom, if possible) | finished tabletop, floor, furniture, cabinets, outdoor wood and cutting board, one per Which Finish picker option |

Showing photos also needs a small code change: the pages draw placeholder cards and don't read an image path yet.

## Last updated

2026-12-13

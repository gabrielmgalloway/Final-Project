# CLAUDE.md — Grain & Finish (wood finish review site)

> This file is the project spec AND Claude Code's memory for this project.
> Read all of it before doing anything. If something here is unclear or contradicts itself, ask. Don't guess.
> Update the **Current status** section at the end of every work session.

---

## Current status

- **Last updated:** 2026-12-15 (final submission)
- **Built so far (Gavin, 12/7):**
  - Step 2 (research) approved. Fiddes USA catalog read (64 items). Approved finish types for comparison: Hard Wax Oil, Wax Polish, Danish Oil, Shellac / French Polish, Exterior Wood Oil. Poly lines, dyes/stains and accessories are not compared. Matchups so far: Hard Wax Oil = Fiddes vs Osmo Polyx-Oil vs Rubio Monocoat Oil Plus 2C; Wax Polish = Fiddes Supreme Wax Polish vs Briwax (third competitor not chosen); the other three types' competitors are still suggestions only (Danish Oil: Watco, Rustins; Shellac: Zinsser Bulls Eye, Liberon; Exterior Oil: Osmo UV-Protection Oil plus one more).
  - `data/products.json` DRAFT for Hard Wax Oil: Fiddes, Osmo and Rubio Monocoat, all 14 criteria, each value has a source URL or is `null` ("Not published"). Prices and per-sq-ft costs are `verified: false`. `verdicts` and `bestOverall` are empty on purpose. Osmo uses its US product, Polyx-Oil High Solid (3031 matte / 3043 satin), from a 2018 (Version 07/18) US sheet hosted on a Shopify CDN; Osmo's own US site now redirects to osmo.de, so recheck against a current Osmo document before the final.
  - **`compare.html` built (Gavin, 12/7, not merged yet):** `compare.html` + `js/compare.js` + `css/compare.css` (Gavin's own stylesheet; the shared `styles.css` is unchanged) + `data/criteria.json` (the 14 criteria) + `data/comparison-pages.json` (all page text; new Gavin-owned file because `site.json` is Gabriel's, and `best-brands.html` will use it too). Sections follow §4.3: finish dropdown, header, overview, quick table, 14 criterion dropdowns, Best Overall dropdown, product links, hard wax oil box, review summary (only shown when a product has one). Passed the Habit 1 test (a product added to `products.json` appears with no other edit), no console errors at 375/768/1280, keyboard toggles work. `?finish=` for a finish with no data (Wax Polish) shows a "not built yet" message from the text file.
  - **`best-brands.html` built (Gavin, 12/7, not merged yet):** `best-brands.html` + `js/best-brands.js` (styles added to `css/compare.css`, text in `data/comparison-pages.json` "bestBrands"). Follows §4.4 exactly: finish dropdown, winner name + 4:3 placeholder, "Why it wins", product link, "See full comparison →" to `compare.html?finish=<same id>`; no runner-ups, table or disclosure line. The winner and the reason come from the finish's `bestOverall` in `products.json` (`summary` is the 2–3 sentence "why"). Passed: no console errors at 375/768/1280, dropdown changes the verdict (tested with an in-memory fake finish), both links work, top bar "Best Brands" is marked current. A finish with no data or no `bestOverall` shows a message instead.
  - **Three more product lines added to `products.json` (Gavin, 12/7):** Wax Polish (Fiddes Supreme Wax Polish vs Briwax Wax Polish; Rustins lists the older Briwax Original as discontinued, so the current product is used), Penetrating Oil / Danish Oil (Fiddes Danish Oil vs Rustins Danish Oil), Exterior Wood Oil (Fiddes Exterior High Build Wood Oil vs Rubio Monocoat Hybrid Wood Protector). Same rules as Hard Wax Oil: every value has a source or is `null`, prices are `verified: false`, verdicts and Best Overall are Claude drafts from sourced values only. Results: Wax Polish -> Fiddes (2 wins), Danish Oil -> Fiddes (1 win, 4 ties), Exterior -> Rubio (2 wins vs 1). Briwax and Rustins are UK makers with no US price (cost shows "US price not sourced yet"). Tested on both pages at 375/1280 with no errors.
  - **Shellac added to `products.json` (Gavin, 12/7):** category `shellac`, Fiddes Transparent Polish (the closest Fiddes match to a clear brush-on shellac; the other Fiddes shellac polishes are not compared) vs Zinsser Bulls Eye Shellac (Clear). Zinsser's specs come from the official Rust-Oleum data sheet BEY-06 (Rev. 031124, `rustoleum.com`), Fiddes's from its product page. Result with two brands, on partial data: Zinsser wins coverage (the only win), dry time and application options are ties, so Best Overall was **Zinsser** (a competitor); see the Liberon note below for how that changed. **Superseded 12/10: Best Overall is now Zinsser Bulls Eye.** The Zinsser price (about $26–$34 a quart) comes from retailer listings seen in a search; I could not open those pages from here, so it is `verified: false`. The Fiddes price is a sale price ($19.00, regular $47.70). Tested on `compare.html` and `best-brands.html` at 375/768/1280 with no console errors (with `shellac` marked compared in memory only).
  - **Watco added to Danish Oil (Gavin, 12/7):** `penetrating-oil` now compares Fiddes, Rustins and Watco Danish Oil. Watco's specs are from the official Rust-Oleum data sheet WAT-02 (Rev. 050620), its product page and its safety data sheet; the 350 VOC version (WAT-06) is not compared. Watco publishes no coverage figure, so coverage stays a Fiddes win over Rustins. **Verdicts were redone for three products and Best Overall changed from Fiddes to Watco** (Watco 2 wins: coats and tint options; Fiddes 1: coverage; sheen tie; 10 criteria no winner). Dry time and coats are no longer ties: Watco's times and coat counts are measured differently from the other two, so dry time has no winner. The Watco price (about $19–$26 a quart) is from retailer listings seen in a search that I could not open, so it is `verified: false`. Tested at 375/768/1280, no console errors (with `penetrating-oil` marked compared in memory only).
  - **Osmo added to Exterior Wood Oil (Gavin, 12/7):** `exterior-oil` now compares Fiddes, Rubio Monocoat and Osmo UV-Protection Oil Extra (420 Clear). Specs are from Osmo's US product sheet (Version 07/18, Shopify CDN, same provenance caveat as the Osmo hard wax oil) plus Osmo's international product page, which is also the product link because osmousa.com redirects to osmo.de. Osmo says this oil is for vertical surfaces only, not decking (its Decking-Oil was added afterwards, see the next Osmo bullet). The US sheet's header says "480 ft²/1 l" but its text says 2.5 L covers about 480 sq ft; the text matches Osmo's page (18 sq m per litre), so about 192 sq ft per litre is used. The Osmo price ($45.99 per 0.75 L, Rockler) is a search snapshot I could not open, so it is `verified: false`. **Best Overall stays Rubio Monocoat** (2 wins: coats and tint options; Fiddes 1: drying time; Osmo 0; 11 criteria no winner). Tested at 375/768/1280, no console errors (with `exterior-oil` marked compared in memory only).
  - **Liberon added to Shellac (Gavin, 12/7):** `shellac` now compares Fiddes Transparent Polish, Zinsser Bulls Eye Shellac (Clear) and Liberon Easy French Polish (Clear, the closest Liberon match). Liberon is a UK maker; its specs are from its UK product page (`liberon.co.uk`), and Rockler lists it in the US at $39.99 (a search snapshot, size not shown, `verified: false`, so no cost per sq ft). Liberon's safety data sheet is on a third-party site that is not allowed, so its odor is not published here. **Verdicts were redone and Best Overall changed from Zinsser to Fiddes**: Liberon's coverage range (86–129 sq ft per litre) overlaps Zinsser's (106–159), so by the overlap rule coverage has no winner and no brand wins any criterion (dry time is a Fiddes/Zinsser tie; 13 criteria have no winner). Under the 12/6 tie rule (Fiddes wins a tie it is part of), Fiddes gets Best Overall. **Superseded 12/10: Best Overall is now Zinsser Bulls Eye.** Tested at 375/768/1280, no console errors (with `shellac` marked compared in memory only).
  - **Osmo Decking-Oil added to Exterior Wood Oil (Gavin, 12/7):** `exterior-oil` now compares four products: Fiddes Exterior High Build Wood Oil, Rubio Monocoat Hybrid Wood Protector, Osmo UV-Protection Oil Extra (vertical surfaces only) and Osmo Decking-Oil (the Osmo oil made for decks). Decking-Oil's specs are from Osmo's US product sheet (Version 07/18, Shopify CDN, same provenance caveat as the other Osmo products) plus Osmo's international page, which is also the product link. The sheet's header says "1 COAT" but its text calls for two coats, so two is used. Prices ($159–$164 per 2.5 L at Tools for Working Wood, $55.50 per 0.75 L at Lee Valley US) are search snapshots I could not open, so `verified: false`. Decking-Oil looks cheapest per job, but by about a cent against the low end of Rubio's range and with unverified prices, so cost has no winner. **Best Overall stays Rubio Monocoat** (2 wins: coats and tint options; Fiddes 1: drying time; neither Osmo oil wins; 11 criteria no winner). Tested at 375/768/1280 with four brands, no console errors, no page overflow (with `exterior-oil` marked compared in memory only).
  - **Osmo Anti-Slip Decking Oil added to Exterior Wood Oil (Gavin, 12/7):** `exterior-oil` now compares five products (the four above plus Osmo Anti-Slip Decking Oil, 430 Clear). **It is a clear top coat, not a standalone finish:** Osmo says it goes over a pigmented oil (such as a colored Decking-Oil) and is "not suitable for a single product application", so its numbers cover the top coat only. Specs are from Osmo's current international product page (also the product link; osmousa.com redirects to osmo.de). Coverage (about 258 sq ft per litre) and the odor wording are from Osmo's international sheet (Version 06/15, Shopify CDN) because the current page doesn't give them; both are `verified: false`, and no US Osmo sheet was found. The price ($53.99 per 0.75 L; $163.99 per 2.5 L, listed unavailable, Tools for Working Wood) is a search snapshot I could not open, so `verified: false`. **Best Overall stays Rubio Monocoat** (2 wins: coats and tint options; Fiddes 1: drying time; none of the three Osmo oils wins; 11 criteria no winner). Cost has no winner because the Anti-Slip price covers only the top coat. It is added as a runner-up, "Only one with an anti-slip additive (top coat only)"; that is Osmo's claim, and no slip test is cited. Tested at 375/768/1280 with five brands, no console errors, no page overflow (with `exterior-oil` marked compared in memory only).
  - **Liberon's four traditional French polishes added to Shellac (Gavin, 12/7):** `shellac` now compares seven products: Fiddes Transparent Polish, Zinsser Bulls Eye (Clear), Liberon Easy French Polish and Liberon Button, Garnet, Black and Special Pale French Polish. The four new ones are shade variants of one Liberon family, from its UK product pages (`liberon.co.uk`, also the product links), and **they publish almost nothing**: no drying time, coats, coverage or sheen, so those cells show "Not published". What they do give: sanding prep, mop or rubber application (not brush), and the shade (golden brown, dark brown, black, colorless). The pages call them French polishes and don't say what they are made of, so the notes don't claim shellac content. Safety data sheets are on a third-party site that is not allowed, so odor is not published. **No US price was found**; the cost cells show UK prices in pounds from search snapshots I could not open (about £8.49–£18.90 for 250 ml), `verified: false`, with no cost per sq ft. **Verdicts were unchanged in outcome at the time** (no criterion winner). **Superseded 12/10: Best Overall is now Zinsser Bulls Eye.** Tested at 375/768/1280 with seven brands, no console errors, no page overflow (with `shellac` marked compared in memory only).
  - **Not built:** Fiddes's other shellac polishes and Liberon's 1 L and 5 L sizes (only Transparent Polish and the 250 ml Liberon cans are compared).
  - **Verdicts and Best Overall in `products.json` are Claude drafts from the sourced values only; the team must review them.** Hard Wax Oil is now 10 of 15 criteria with a winner (see the 12/10 block). Verdicts are still Claude drafts that the team must review. 9 criteria show "No winner yet" (`winner: null`) because the numbers aren't published or not comparable. A spec can carry a `note` instead of a value (used for Osmo cost: "US price not sourced yet"), because `null` would show "Not published".
- **Built so far (merged to `main` 12/6):**
  - Step 1 (setup): Gabriel's four page shells, folders, empty `data/site.json` + `data/finishes.json`, README skeleton. Gavin makes his own files (`compare.html`, `best-brands.html`, `products.json`, `criteria.json`, their JS) on his branch.
  - Step 3 (shared design pieces): `css/styles.css` (all §5 values as CSS variables), `js/data.js` (`GF.load`, helpers), `js/layout.js` (top bar, sidebar, mobile ☰ menu + "Finish types" dropdown, footer, and the components `GF.accordion`, `GF.winnerBadge`, `GF.placeholderCard`, `GF.hwoBox`). Page scripts start with `GF.ready.then(({site, finishes}) => ...)`. All visible text, including button/badge labels, comes from `site.json` (`labels`, `hwoBox`, `nav`, etc.).
  - Prep for Gavin (12/6): `site.json` filled with the wording the spec gives (nav, footer, box title, labels); disclosure, "How we pick winners" text and the hard wax oil box text are still empty and stay hidden until written. `finishes.json` has `hard-wax-oil` and `wax-polish` (ids and names only). New shared component `GF.specValue` shows "Not verified yet" / "Not published" labels and source links.
  - Step 4, Home page (merged to `main` 12/6): `index.html` + `js/home.js`, all text in `site.json` "home". Passed its "Done when" checks and the Habit 1 test. The two teaser sentences and the "Finishes we compare" heading are Claude drafts awaiting Gabriel's approval. **Approved 12/15.**
  - Test page: `test.html` + `js/test.js` + `data/test/` **deleted 12/10** (Gabriel), after both people's pages were built and a full-site test passed.
- **Interim choices (change if the team decides otherwise):** heading sizes and spacing are a temporary scale in `styles.css`; the sidebar shows at 1024px and wider, so 768px tablets get the mobile layout; placeholder cards are HTML/CSS, so no placeholder .jpg files are needed.
- **Next:**
  - **Research split (Gabriel, 12/6):** Gabriel is doing the finish-type research for the Which Finish page (step 2, second half), including polyurethane. **Gavin's Claude Code: skip that part**; research only the Fiddes USA product lines and their competitors.
  - Gabriel's finish-type list is in `research/finish-types.md` (9 finish types). **Gabriel approved it 12/6; waiting for Gavin.** Gavin: read it and tell Gabriel if you approve or disagree.
  - **`data/finishes.json` is filled (12/6)** with all 9 finish types, without waiting for Gavin (Gabriel's call; adjust later if needed). Each has what it is, best for, pros/cons, durability, maintenance, price range (retailer snapshots, `"verified": false`), picker tags, the picker options it's recommended for, and sources. Only `hard-wax-oil` and `wax-polish` are `"compared": true`; if Gavin adds a product line for another type, set it to true.
  - **Which Finish? page built (merged to `main` 12/6):** `which-finish.html` + `js/which-finish.js`, text in `site.json` "whichFinish". Passed its "Done when" checks. `?for=<tag>` preselects an option. The hard wax oil vs. poly box paragraph (`site.json` `hwoBox.body`) (approved 12/15); Gavin's comparison page uses the same box.
  - **Why Hard Wax Oil page built (merged to `main` 12/7):** `why-hard-wax-oil.html` + `js/why-hard-wax-oil.js`, text in `site.json` "whyHwo", every section with sources. The table's price row reads `finishes.json`. All page text (approved 12/15). `whyHwo.table.showEdge` is `false` (Gabriel, 12/7: Edge column off).
  - **"Buy Fiddes Hard Wax Oil" button** reads the Fiddes product's `productUrl` from `products.json` (category `hard-wax-oil`, brand `Fiddes`) and stays hidden until that exists. The Fiddes product page is https://fiddesusa.com/shop/floor-finishes/hard-wax-oil/, and `products.json` already uses it, so the button shows.
  - **About page built (merged to `main` 12/7):** `about.html` + `js/about.js`, text in `site.json` "about". The "Our connection to Fiddes USA" section shows `site.json` `disclosure` (same line as the footer) and is **hidden until Tom's wording is added**. The source list is collected automatically from `site.json`, `finishes.json` and `products.json`. "Who made this site" text (approved 12/15).
  - All four of Gabriel's pages are built. Remaining for Gabriel: approve Claude's draft text, add Tom's disclosure wording when it arrives, README (Habit 3).
  - Gavin: step 4 on his branch. Done so far: Hard Wax Oil `products.json` draft (Fiddes, Osmo, Rubio Monocoat). Still open: US prices for Briwax, Rustins, Zinsser, Watco and the Osmo exterior oils (the Osmo exterior and decking, Zinsser, Watco and Liberon prices are only search snapshots). Tell Gabriel the finish id of any new product line so he can add it to `finishes.json`.
- **12/8 (Gabriel's session):** `penetrating-oil`, `exterior-oil` and `shellac` set to `"compared": true` in `finishes.json`; "How we pick winners" footer text written in `site.json`; the Why Hard Wax Oil "Safe around the home once cured" benefit removed (it conflicted with the Fiddes safety data sheet). **Research decisions for the criteria makers don't publish are in `research/unpublished-criteria.md` (all five finish types done 12/8; Hard Wax Oil and Exterior Wood Oil gain wins for Rubio, and **Shellac's Best Overall changes to Zinsser Bulls Eye** after the Shellac data was researched and the tie rule changed). Applied 12/10.**
- **12/10 (Gabriel's session, merged to `main`):** Hard Wax Oil verification, Gabriel's half. Results in `research/hwo-verification.md` ("Results: Gabriel's part") and the "12/10 check" table in `research/unpublished-criteria.md`. Four independent tests read in full; Hard Wax Oil decisions revised (still Rubio 5, Fiddes 2, Osmo 2). Unsupported hard wax oil claims on Gabriel's pages fixed (brush marks, "interior only", "breathe", spot repair wording, price range). New environment `final-project` lets sessions open the manufacturer, retailer and test sites. **Done: Osmo priced from Tools for Working Wood and Woodcraft; Rockler is blocked in Gavin's environment.** Still for Tom: Fiddes cure time, VOC figure, technical data sheet.
- **12/10 (Gavin's session, merged to `main`, PR #12):**
  - **Hard Wax Oil values verified.** All 27 sourced values were opened and checked against their sources on 12/10, and 26 are `verified: true`. One correction: Rubio's sanding grit is 120 for furniture, stairs and countertops (100–150 acceptable) and 100–120 for floors. Rubio's 1.3 L price ($241.99; Pure $189.99) is verified on Rubio's own page. Rubio's pages do open with a plain request. An earlier note saying they block automated requests was wrong: a browser User-Agent header triggered the block.
  - **Osmo Polyx-Oil High Solid:** Osmo has no US product page (osmousa.com redirects to osmo.de; int.osmo.com has no page for 3031/3043). `productUrl` is now a US retailer listing for 3043 (Tools for Working Wood). `cost` is $56.99 per 0.75 L there and $57.99 per 0.75 L and $169.99 per 2.5 L at Woodcraft, checked 12/10, about $0.26–$0.30 per sq ft per coat. Open flags: the 2018 US sheet's header says 1 COAT but its directions, Woodcraft and Osmo's international page all say two coats (two confirmed, so Rubio keeps the coats win); and VOC is under 450 g/L on the sheet but under 270 g/L on Woodcraft ("new North American formulation"). Check both before 12/14.
  - **Decisions in `research/unpublished-criteria.md` applied** (approved by Gabriel and Gavin; newest decision wins). **Durability added as criterion 15** (`criteria.json` plus a verdict in every category: Hard Wax Oil is a Fiddes/Rubio tie, the other four have no winner). Hard Wax Oil aesthetics goes to Fiddes as a judgment call (the verdict text says the tests disagreed). Wax Polish cure time, abrasion between coats and sanding scratches are "N/A for this product type" for both products, as is Briwax's coverage. Fiddes Supreme's odor shows Fine Woodworking's "fairly strong mineral spirits smell".
  - **Best Overall, 12/8 tie rule re-applied to every category:**
    - Hard Wax Oil: Rubio 5, Fiddes 3, Osmo 2 → Rubio Monocoat.
    - Wax Polish: Fiddes 3, Briwax 0 → Fiddes.
    - Danish Oil: Watco 2, Fiddes 1 → Watco.
    - Exterior Wood Oil: Rubio 4, Fiddes 1, Osmo 0 → Rubio Monocoat.
    - Shellac: Zinsser 1, others 0 → **Zinsser Bulls Eye**. That replaces the old tie, which only existed while no product won a criterion. The win is number of coats ("1 or more light coats", a minimum), so it is a thin lead on partial data.
    - (Checked in Gabriel's session: tallies recomputed from `products.json` match, and both comparison pages for all five finish types show no errors or overflow at 375/768/1280.)
  - **Not applied, because the cited sources don't say it:** Liberon Garnet drying time ("about 1 hour"; Liberon's guide has no such figure) and Briwax "lightly sand with fine glass paper". Liberon's between-coats sanding is general French polishing technique in Liberon's guide, not a per-product figure; the values say so.
  - Several Hard Wax Oil verdicts (ease of application, sanding scratches, aesthetics, durability) rest on independent tests that tested Osmo Polyx-Oil Original, not the US High Solid version; the page text says so. `compare.js` now shows "N/A for this product type" cells and a small independent-findings line under a value.
  - Live site checked after Pages rebuilt: all five finish types on `compare.html` and `best-brands.html` at 375/768/1280, plus the other four pages, with no console errors and no sideways scrolling (the old `why-hard-wax-oil.html` overflow is gone). Real-phone check still to do.
  - (Superseded 12/13: everything except 4 Briwax values is now verified; see the 12/13 block.)
- **Next (12/10):**
  - **Wax Polish verification**, same split as Hard Wax Oil: Gavin verifies sourced values in `products.json`; Gabriel fills gaps (Briwax odor/toluene, Briwax US price, sanding grit) and checks the N/A calls.
  - **Email Tom** (draft ready): Fiddes Hard Wax Oil technical data sheet; cure time matters most (if under Rubio's 5 days, Hard Wax Oil becomes a 4–4 tie). Also Danish Oil and Exterior High Build cure times and the exterior oil's VOC.
  - Every "Not verified yet" value (Wax Polish, Danish Oil, Exterior Wood Oil, Shellac, plus review-based Hard Wax Oil values) needs checking by the final (12/14). Osmo's US sheet is from 2018.
- **12/10 (Gabriel's session): full-site test passed** (all pages at 375/768/1280, every internal link, menus, picker, dropdowns, keyboard controls, crash tests with bad links and missing or broken data files): no problems found. Not covered: the live github.io address (tested the same files locally), a real phone, and whether every external link still resolves. Note for the polish pass: on phones the comparison table scrolls sideways and only the Fiddes column shows at first.
- **12/12 (Gabriel's session, merged to `main` 12/13):** Wax Polish verified (Gabriel away; Claude worked alone). Results and questions in `research/wax-verification.md`. Every Wax Polish value matched its source; Fiddes Supreme's price can now be `verified: true`. **Toluene answered:** the current UK Briwax Wax Polish has none (Feb 2025 safety data sheet, "Paraffinic" odour), so odor stays no winner and the result is unchanged (Fiddes 3, Briwax 0). **Open question for the team:** the site compares Rustins' UK Briwax, which has no US price; US buyers get Briwax International's **Briwax Original** (toluene; Rockler $39.99 per 16 oz). Switching would give Fiddes odor and a firmer ease win but turn coats into a tie and drying time into no winner: projected **Fiddes 2, Briwax 0** (US sheet: 60–90% toluene; briwax.com blocks automated reading, so its directions need a browser check). Gavin applies the changes in section 5 after approval.
- **12/13 overnight (Gabriel's session; Claude did Gabriel's and Gavin's work alone at Gabriel's request; on `Gabriel/branch`, not merged).** Details and every correction in `research/overnight-verification.md`.
  - **Every value in `products.json` is now verified except 4 Briwax Original values** (sanding grit, application, drying time, coats), which come from the UK sheet until someone reads briwax.com in a browser. Danish Oil, Exterior Wood Oil, Shellac and the review-based Hard Wax Oil values were all re-opened and checked; prices now come from pages that open (Home Depot, Rockler, Tools for Working Wood, Highland, ThePaintStore, Rubio, Fiddes). Rockler now opens from this environment.
  - Corrections: Watco Natural quart is $21.00–$27.99; Osmo Decking-Oil $163.99 / $52.99–$53.99; Zinsser Bulls Eye $31.98 per quart (Home Depot); Liberon Easy French Polish $39.99 per 250 ml; Liberon Button coats "up to 10" (retailer); Liberon Special Pale drying time and coverage now "Not published" (only source can't be opened); Watco review wording; Amazon and Festool claims on Rubio Hybrid dropped (can't be re-checked).
  - **Hard Wax Oil durability changed from a tie to Fiddes (Claude draft, team to review):** Peak Oak had been misread; in its 48-hour test washing-up liquid stained Rubio (and Osmo), while Fiddes stayed stain-free. **Tally now Rubio 5, Fiddes 4, Osmo 2; Best Overall still Rubio.** Other finish types' results are unchanged.
  - `finishes.json` price ranges re-sourced from pages that open and verified (old Walmart/Zoro/Ace snapshots couldn't be checked). Dead Craftsman Hardware source removed. About page wording no longer says values are "still being checked". `lastUpdated` 2026-12-13.
  - README complete (Habit 3). Compare page: a "scroll sideways" hint shows above the quick table when it doesn't fit (phones and 768px tablets), and the Spec column stays in view.
  - **Gavin's files changed tonight:** `data/products.json` (values, verdicts, Best Overall text), `js/compare.js`, `css/compare.css`, `data/comparison-pages.json` (new `tableScrollHint`). Gavin's branch has nothing newer than `main`, so no merge conflicts as of 12/13.
  - Checks passed: all five finish types on both comparison pages and the other four pages at 375/768/1280 (no errors, overflow or stray text); full-site test (0 problems); Habit 1 test (a product added to `products.json` appears with no other edit); every page has a unique title and meta description; all 289 external links open in a new tab. Link check: 108 of 116 data URLs open; the rest refuse automated requests or are on hosts this environment doesn't allow (list in the research file).
  - **Next (before 12/14):** Gabriel reads briwax.com in a browser (US directions, colors, sizes) so the last 4 values can be verified; team reviews the Hard Wax Oil durability change and the open questions in `research/overnight-verification.md` (Rustins has no US seller: swap it like Briwax?; Fiddes Danish Oil "3 coats" vs "4 exterior"; Special Pale source); Tom's disclosure wording and answers; merge to `main` and check the live site and a real phone; user testing (§13 still deferred).
- **12/15 (Gabriel's session):** briwax.com read in a browser: 13 colors, so **Wax Polish tint options goes to Briwax (Fiddes 2, Briwax 1; Best Overall still Fiddes)**. The US page has no directions, so the 4 UK-sheet values are verified against their cited UK source and say so in their text. **No "Not verified yet" labels are left.** Team decisions (durability, Rustins, Fiddes coats) settled; see §14. Disclosure written (§14). User testing session 1 done 12/15 (§13; two fixes made). Real-phone check done 12/15 (Gabriel's phone, live site). Note: briwax.com's product Description tab contains an unrelated crypto-casino spam paragraph (likely injected); not used.
- **12/15 FINAL SUBMISSION (Gabriel's session; submitted from `main` at commit a1f870e, the version live on GitHub Pages).**
  - **Spec §10 "Must have for the final":** every value checked against its source, with no "Not verified yet" labels left ✔; disclosure written and live (Tom couldn't approve wording in time) ✔; fixes from user testing made ✔ (not yet retested with a person); README complete ✔; site live at https://gabrielmgalloway.github.io/Final-Project/ ✔. Tom's other answers (product priorities, click tracking, photos) never arrived, so nothing was applied for them.
  - **12/15 changes:** Briwax Original colors and sizes from briwax.com (tint options to Briwax; Wax Polish Fiddes 2, Briwax 1); team decisions recorded in §14; Claude's draft text approved; 14 "No winner yet" criteria became ties and the rest now read "Not enough data" (no winner or Best Overall changed); user testing session 1 (§13) and its two fixes (home button hints and home-page disclosure; "Not sure which type of finish you need?" link on Compare and Best Brands).
  - **Final results:** Hard Wax Oil → Rubio Monocoat (Rubio 5, Fiddes 4, Osmo 2); Wax Polish → Fiddes (2–1); Danish Oil → Watco (2–1); Exterior Wood Oil → Rubio Monocoat (4–1); Shellac → Zinsser Bulls Eye (1–0).
  - **Final test (12/15), all passed:** all 5 JSON files valid; all 8 JS files have no syntax errors; every page has one unique title and meta description; all 6 pages and all 5 finish types on Compare and Best Brands at 375/768/1280 with no errors, overflow or stray text; full-site test 0 problems; 28 crash tests pass; external links open in a new tab; add-a-product test passes. Not covered: the github.io address from Claude's environment (deploy succeeded; Gabriel checked it on his phone).
  - **Sent to the teacher:** live site link, GitHub repo link, and a zip of `main` (38 files) plus a one-page test report.
  - **Left after submission:** retest the two user-testing fixes; more testers (§13 asks for 3–5); Tom's review of Fiddes specs and claims, product priorities, click tracking and photos (§15); the Liberon Special Pale drying time and coverage (only source, manualzz.com, blocks automated reading); whether to show the Fiddes Hard Wax Oil safety data sheet's flammable / "may cause cancer" classification; heading sizes and spacing (§14); check that the name "Grain & Finish" isn't taken.
- **Known issues:** the look (spacing, heading sizes, overall polish) is good enough for the prototype but needs another pass later (Gabriel, 12/6). Also see "Not yet decided" and "Ask the client" at the bottom.
  - Fiddes publishes little: its data sheet is a safety data sheet, so cure time, abrasion between coats and sanding scratches are `null` for Fiddes. Sanding scratches, ease of application and aesthetics: resolved for the five finish types by the 12/10 review-based decisions; still null for makers who publish nothing and where no test exists.
  - Open question: whether to show that the Fiddes Hard Wax Oil safety data sheet classifies it as flammable and "may cause cancer" (H350, 30–60% naphtha). It is not one of the 15 criteria.
  - `compare.html` needs from Gabriel (shared files, not edited by Gavin): fill `howWePickWinners.body` in `site.json` (done 12/8; updated 12/10 for 15 criteria) and note that `finishes.json` calls Danish oil `penetrating-oil`, so any later Danish Oil comparison must use that id. An empty verdict has no shared label; the page uses its own "Not enough data" text from `comparison-pages.json` (was "No winner yet" until 12/15).
  - Gavin's cloud research environment only allows the Fiddes, Rubio, Rustins, Osmo, Rust-Oleum (`www.rustoleum.com`, for Zinsser and Watco), `gabrielmgalloway.github.io`, `liberon.co.uk`, `toolsforworkingwood.com` and `woodcraft.com` (plus their `www.` versions) hosts; Gabriel's `final-project` environment opens more; other competitor and retailer sites are blocked until added.
  - **FIXED 12/8 (merged to `main` 12/8):** the overflow below came from a `td:last-child` rule meant for the old Edge column, which hit the Polyurethane column once Edge was turned off. Now scoped to `.why-table__edge`; no overflow at 375/768/1280.
  - **(Resolved; fix merged 12/8.) Bug on the live site (found 12/7, Gabriel's page):** `why-hard-wax-oil.html` scrolls sideways at 768 and 1280px. The comparison table (`.why-table`) is about 981px wide with no scrolling wrapper, so it runs past the content column (the page is 1004px wide at 768px and 1301px at 1280px). 375px is fine. Likely fix: wrap the table in a scrolling container like `.compare-table-wrap` in `css/compare.css`, or lower its min-width. Gabriel's files, so Gavin's Claude Code did not change it.
  - **GitHub Pages is live (12/7)** at `https://gabrielmgalloway.github.io/Final-Project/`. All six pages loaded with no console errors or failed requests at 375/768/1280, except the overflow above. The real-phone check is still to do.

---

## 1. Project summary

**Grain & Finish** is a wood finish review and comparison site built by Gabriel Galloway and Gavin Sandner for their client **Tom Nobles, who runs Fiddes USA**. Its users are higher-end buyers who finish wood themselves (DIYers and handymen) and want a second opinion before buying. The one main thing it must do is **compare wood finishes fairly and make the case for hard wax oil, so buyers trust it and choose Fiddes products**, while still saying so when a competitor is better.

---

## 2. Users and goals

| User | What they need to accomplish |
|---|---|
| **High-end DIYer** (main user) | One of three things, each with its own home page button: (A) dig into a full brand comparison for a finish type, (B) figure out which type of finish to use for their project, (C) get a quick answer on which brand is best for a finish type. |
| **Handyman / finisher** | Same needs and same pages as the DIYer. No special features. |
| **Tom (client / owner)** | Have a credible, fair-looking site he can send a link to when customers ask "why Fiddes?" |

---

## 3. Site map and navigation

### Pages

| Page | File | Reached from |
|---|---|---|
| Home | `index.html` | Logo, top bar |
| Which Finish Should I Use? | `which-finish.html` | Home button B, top bar |
| Full comparison (one per finish type) | `compare.html?finish=<id>` | Home button A, top bar "Compare", sidebar, Which Finish page |
| Quick verdict / Best Brands (one per finish type) | `best-brands.html?finish=<id>` | Home button C, top bar "Best Brands" |
| Why Hard Wax Oil? | `why-hard-wax-oil.html` | Top bar, home teaser, hard wax oil vs. poly box "Learn more" |
| About | `about.html` | Top bar |

`compare.html` and `best-brands.html` each open with a **dropdown to pick the finish type**. The page fills in from the data files for whichever finish is picked.

### On every page

- **Top bar (desktop and mobile):** Home · Which Finish? · Compare · Best Brands · Why Hard Wax Oil · About
- **Left sidebar (desktop):** lists every finish type the site compares; each links to its full comparison page.
- **Mobile:** the sidebar disappears, and the finish types move into a dropdown in the top bar. The top bar links collapse into a ☰ menu.
- **Footer:**
  - "Grain & Finish © 2026"
  - "Last updated: [date]" (read from `data/site.json`)
  - One-line disclosure of the Fiddes USA connection (**wording pending Tom**; see Ask the client #1)
  - Main links repeated
  - A small **"How we pick winners"** link that expands to explain the scoring method

### Words: "finish," not "stain"

- Everything visitors read says **"finish."** Hard wax oil and wax polish are finishes, not stains.
- **"Stain" is used only in page `<title>`s and meta descriptions**, so people who search "stain" still find the site. Example: `Hard Wax Oil Finish & Stain Comparison | Grain & Finish`.

---

## 4. Page-by-page requirements

### 4.1 Home
**Purpose:** say what the site is, and send each visitor down the right path.

Sections, in order:
1. **Headline + pitch:** "Grain & Finish," then "Honest comparisons of premium wood finishes."
2. **Three buttons:**
   - A: **"Specific Finish Comparisons"** → `compare.html`
   - B: **"Which Finish Should I Use?"** → `which-finish.html`
   - C: **"Best Brand for Each Finish"** → `best-brands.html`
3. **"Why hard wax oil?" teaser:** two sentences plus a "Learn more" link to the Why Hard Wax Oil page.
4. **Finish type cards:** one card per finish type the site compares, each linking to its comparison page.
5. Footer.

**Done when:** all three buttons go to the right page, the cards come from the data file, and it looks right at 375px and 1280px.

### 4.2 Which Finish Should I Use?
**Purpose:** help someone who doesn't know which *type* of finish they need. Covers **every** finish type a buyer might consider, including types Fiddes doesn't sell, such as polyurethane.

- **Layout:** a picker titled **"What are you finishing?"** with these options:
  Tabletops/countertops · Floors · Furniture · Cabinets · Outdoor wood (decks, furniture) · Cutting boards/food-contact · **Show all finishes**
- Picking an option shows the matching finish types. Each one shows, in this order:
  1. What it is (one sentence)
  2. Best for… (project types)
  3. Pros and cons
  4. Durability and maintenance level
  5. Price range
  6. A **"Compare brands →"** button, only for finish types the site compares (none for poly)
- **Hard wax oil is the recommended choice** wherever it fits the project. Poly is described honestly, but it is never the recommendation here.
- The **"Why hard wax oil over polyurethane?" box** (4.5) appears on this page, next to where poly is shown.

**Done when:** every picker option shows at least one finish, "Show all" shows all of them, the box expands, and the "Compare brands" buttons land on the right comparison.

### 4.3 Full comparison page (`compare.html`, button A)
**Purpose:** the in-depth comparison of every brand in one finish type.

Sections, in order:
1. **Finish type dropdown** (preselected from `?finish=`)
2. **Header:** finish name + a one-paragraph explanation of what this finish type is
3. **Overview:** most common uses + the best overall brand with a one-sentence reason + a link to that product
4. **Quick comparison table:** every brand side by side, with key specs at a glance (scrolls sideways or collapses on mobile)
5. **One dropdown (accordion) per criterion** (§7). Each shows a winner badge (or "Tie" / "N/A for this product type"), a 2–4 sentence reason, and each brand's value.
6. **"Best Overall" dropdown, placed near the bottom** after the criteria. It holds the summary verdict plus runner-up picks (e.g., "Best budget pick," "Easiest for beginners").
7. **Product links:** one for every brand. Fiddes products link to their Fiddes USA product page; competitors link to their official product page.
8. **"Why hard wax oil over polyurethane?" box** (hard wax oil comparisons only), see 4.5
9. **Customer review summary** (per product, optional): common praise and complaints, **paraphrased and linked to real sources.**

**No polyurethane products in comparisons.** Comparisons are between brands of the same finish type.

**Done when:** every criterion dropdown shows a winner, Tie, or N/A with a reason; every value has a source or a status label; and every product link works.

### 4.4 Quick verdict page (`best-brands.html`, button C)
**Purpose:** the fast answer, a short version of the comparison page.

1. **Finish type dropdown**
2. **Winning brand name + placeholder photo** (4:3)
3. **"Why it wins":** 2–3 sentences
4. **A link to that product's page** (Fiddes USA page for Fiddes products, official page for competitors)
5. **"See full comparison →"** button to `compare.html?finish=<same id>`

No runner-ups, no table, no disclosure line here (the footer carries the disclosure).

**Done when:** switching the dropdown changes the verdict, and both links work.

### 4.5 "Why hard wax oil over polyurethane?" box
- A **collapsed card** (not a pop-up that blocks the page) titled "Why hard wax oil over polyurethane?"
- Clicking it expands a one-paragraph answer.
- A **"Learn more"** button at the bottom goes to the Why Hard Wax Oil page.
- Appears on hard wax oil comparison pages and on the Which Finish page.
- Must be usable by keyboard (Enter/Space toggles, `aria-expanded` set).

### 4.6 Why Hard Wax Oil?
**Purpose:** the strong, easy-to-find case for hard wax oil over polyurethane.

Sections, in order:
1. What hard wax oil is and how it works
2. Benefits
3. **"When poly might make sense"**: one short, honest section. This is the only place the site says poly can be the better choice.
4. Hard wax oil vs. poly comparison table
5. Call to action: links to the hard wax oil comparison and to buy Fiddes Hard Wax Oil

**Done when:** the argument is clear and strong, the poly section is short and honest, and both call-to-action links work.

**Gabriel (12/6):** polyurethane is described fairly elsewhere on the site (the Which Finish page), but this page must make a **convincing** case for hard wax oil. Lead with hard wax oil's real strengths (natural look and feel, spot repair instead of full sanding, easy maintenance) and back each one with a source. Stay within the honesty rules: no invented claims, and the short "When poly might make sense" section stays.

### 4.7 About
- Who made the site and why
- The Fiddes USA connection (disclosure; **wording pending Tom**)
- Data sources and the last-updated date
- ("How we pick winners" lives in the footer link, not here.)

### 4.8 Images (prototype and final)
No real photos yet. Each product shows a **placeholder card** (4:3, brand + product name, styled to match the site). **Never download or hotlink competitor product photos.** Keep a list of every image needed in the README.

---

## 5. Design system

### Colors (palette: Charcoal & Brass)
| Use | Hex |
|---|---|
| Page background | `#FFFFFF` |
| Body text | `#1E1E1E` |
| Headings | `#2F2A26` |
| Buttons, winner badges, accents | `#B08442` (brass) |
| Text on brass | `#1E1E1E`. **Never white on brass** (not enough contrast) |
| Small/muted text | `#6B6B6B` (no lighter, so it still meets WCAG AA) |

- Winner badges look **the same whichever brand wins.**
- Don't copy Fiddes's own brand colors.

### Fonts (Google Fonts)
- **Headings:** DM Serif Display
- **Body:** DM Sans, **18px**, line height about 1.6
- Heading sizes: *not decided yet* (see "Not yet decided")

### Layout rules
- **Max content width:** 1280px, centered
- **Buttons:** square corners (**0px radius**), brass fill, dark text
- **Images/placeholders:** **4:3**
- Generous white space; it should feel like a trustworthy review site, not an ad.
- Responsive breakpoints to check: **375px, 768px, 1280px**

### Reference sites
| Site | Borrow | Avoid |
|---|---|---|
| Wirecutter | "Our pick / Runner-up / Budget pick" verdict boxes | Long walls of text before the answer |
| RTINGS | Clean side-by-side comparison tables | Cluttered, data-heavy look with too many numbers |
| Rubio Monocoat / Osmo sites | Premium wood photos and white space | Salesy, one-brand feel |

---

## 6. Products and research rules

### Known matchups (from Tom)
| Finish type | Fiddes product | Competitors |
|---|---|---|
| Hard Wax Oil | Fiddes Hard Wax Oil | Osmo Polyx-Oil, Rubio Monocoat Oil Plus 2C |
| Wax Polish | Fiddes Supreme Wax Polish | Briwax |

### Everything else
Claude Code researches **every product line Fiddes USA sells** (starting from the Fiddes USA website) and 2–3 main competitors for each, plus the finish types for the Which Finish page (including polyurethane). **Present the full list to Gabriel and Gavin and wait for approval before building it.**

### Honesty rules (non-negotiable)
- **Never invent** specs, prices, test results, ratings, reviews, or quotes.
- Every spec value carries a **source URL** (manufacturer page, technical data sheet, or retailer listing).
- Every value has a status, shown on the page:
  - `"verified": true` → show the value
  - `"verified": false` → show the value with a visible **"Not verified yet"** label (allowed on the prototype only)
  - Manufacturer doesn't publish it → show **"Not published"**
- If a competitor is better on a criterion or a whole product, **the site says so**, with the same visual weight as a Fiddes win. Fiddes gets the benefit of the doubt only on true ties or judgment calls.
- Review summaries are paraphrased from real public sources and linked. No long copied passages.

---

## 7. Review criteria (from the team's research)

Every product is rated on these 15 criteria plus Best Overall. If a criterion doesn't apply, show "N/A for this product type"; don't hide the row.

1. Cost (price + price per sq ft)
2. Sanding grit level
3. Application options
4. Drying time (hours)
5. Curing time (days)
6. Number of coats
7. Abrasion between coats
8. Coverage claims
9. Sheen levels
10. Tint options
11. Odor
12. Sanding scratches
13. Ease of application
14. Aesthetics
15. Durability (resistance to water, stains, solvents and scratches, judged from independent tests) *(added 12/10 by Gabriel)*

★ **Best Overall:** a summary verdict. **Decided 12/6 (Gabriel):** Best Overall goes to the product that **wins the most categories**. If two or more products tie on category wins: **the cheaper one wins** (the winner of the Cost criterion); **if Cost has no winner, the result is a tie** and no Best Overall is named. *(Changed 12/8 by Gabriel; before that, ties went to Fiddes.)* Criteria marked "tie" or "n/a" don't count as a win for anyone.

---

## 8. Data and file structure

**Rule for Claude Code: no content typed directly into page code. Pages read everything from the data files.**

```
/
├── CLAUDE.md                 ← this file
├── README.md                 ← for people (see Habit 3)
├── index.html
├── which-finish.html
├── compare.html
├── best-brands.html
├── why-hard-wax-oil.html
├── about.html
├── css/
│   └── styles.css            ← colors, fonts, layout rules as CSS variables
├── js/
│   ├── data.js               ← loads the JSON files
│   ├── layout.js             ← top bar, sidebar, footer (shared on every page)
│   └── [one file per page]
├── data/
│   ├── site.json             ← site name, nav links, home text, footer text, disclosure, "how we pick winners", lastUpdated
│   ├── finishes.json         ← every finish type (incl. poly): what it is, best for, pros/cons, durability, price range, picker tags, compared yes/no
│   ├── criteria.json         ← the 15 criteria: id, name, short explanation
│   └── products.json         ← comparison categories, products, spec values, verdicts, links
└── images/
    ├── placeholders/         ← placeholder-<brand>-<product>.jpg
    └── products/             ← real photos later: <brand>-<product>.jpg (lowercase, hyphens)
```

### `products.json` shape (Claude Code may refine; keep this idea)
```json
{
  "categories": [
    {
      "id": "hard-wax-oil",
      "name": "Hard Wax Oil",
      "intro": "...",
      "commonUses": ["Tabletops", "Floors", "Furniture"],
      "bestOverall": { "productId": "fiddes-hwo", "reason": "...", "runnersUp": [{ "label": "Best budget pick", "productId": "..." }] },
      "showHwoBox": true,
      "verdicts": { "cost": { "winner": "osmo-polyx", "explanation": "..." } },
      "products": ["fiddes-hwo", "osmo-polyx", "rubio-monocoat-2c"]
    }
  ],
  "products": {
    "fiddes-hwo": {
      "brand": "Fiddes",
      "name": "Hard Wax Oil",
      "productUrl": "https://... (Fiddes USA product page)",
      "image": "images/placeholders/placeholder-fiddes-hwo.jpg",
      "specs": {
        "dryTimeHours": { "value": "...", "unit": "hours", "source": "https://...", "verified": false }
      },
      "reviewSummary": { "pros": ["..."], "cons": ["..."], "sources": ["https://..."] }
    }
  }
}
```
A `winner` can be a product id, `"tie"`, or `"n/a"`.

---

## 9. Technical requirements

- **Plain HTML, CSS, and vanilla JavaScript.** No frameworks, no build step, no backend, no paid services.
- Pages load the JSON with `fetch()`, which **doesn't work by double-clicking `index.html`**. Preview with a local server (`python3 -m http.server`) or the GitHub Pages link.
- **Hosting:** GitHub Pages from the `main` branch, for both class deadlines. A different host for the public launch is an open question.
- **Responsive:** works at 375px, 768px, and 1280px. Mobile matters, since people check it in the store or on the job.
- **Accessible:** semantic HTML; dropdowns, accordions, and the picker work by keyboard; `aria-expanded` on toggles; alt text on every image; WCAG AA contrast.
- **SEO basics:** a unique `<title>` and meta description per page (with "stain" for search, see §3).
- External links open in a new tab.

---

## 10. Priorities

### Must have for the prototype (Mon 12/7)
- All six pages, the three home buttons, the top bar + sidebar (mobile dropdown), and the footer
- **Every researched product line** (after the team approves the list), with unchecked values labeled "Not verified yet"
- Which Finish picker, comparison dropdowns and tables, quick verdict pages, and the hard wax oil vs. poly box
- The full design system (§5)
- Works on phones
- Merged to `main` and live on GitHub Pages

### Must have for the final (Mon 12/14)
- Every spec checked against its source; **no "Not verified yet" labels left**
- Tom's answers applied (disclosure, product priorities, click tracking if he wants it)
- Fixes from user testing
- README complete
- Site live at a public link

### Nice to have
- Real photos replacing the placeholders, plus an image carousel (arrows, swipe, captions)

### Stretch feature
- **DIY Tutorials with videos:** step-by-step guides per finish type (prep → sand → apply → buff → cure → maintain), with embedded how-to videos on each tutorial page. **Don't build until asked.**

---

## 11. Team workflow (two people, one repo)

| Person | Owns | Branch |
|---|---|---|
| **Gabriel** | Home, Which Finish?, Why Hard Wax Oil, About, **and all shared files** (`css/`, `js/layout.js`, `js/data.js`, `data/site.json`, `data/finishes.json`, CLAUDE.md, README.md) | Gabriel's branch (already set up) |
| **Gavin** | Full comparison page, quick verdict page, `data/products.json`, `data/criteria.json` | Gavin's branch (already set up) |

**Rules for Claude Code:**
- At the start of each session, **ask who you're working with and confirm you're on their branch.**
- Only edit files that person owns. If a change needs a file the other person owns, stop and say so.
- Shared files are changed only on Gabriel's branch. Gavin's branch pulls them in from `main`.
- Pull the latest `main` before starting. Merge into `main` only after the page has been checked.

### Shared pieces (read this, Gavin's Claude Code)
- The reference test page (`test.html`, `js/test.js`, `data/test/`) was **deleted 12/10**. To see the shared pieces in use, look at the real pages.
- The shared pieces live in `js/layout.js` (`GF.accordion`, `GF.winnerBadge`, `GF.specValue`, `GF.placeholderCard`, `GF.hwoBox`) and `js/data.js` (`GF.load`, `GF.el`, `GF.link`). Each is documented at the top of its file. Page scripts start with `GF.ready.then(({site, finishes}) => ...)` and load their own files with `GF.load("products")`.
- Labels such as "Tie", "Winner: {name}" and "Not verified yet" come from `data/site.json` `labels`. If a page needs a new shared label or component, that's a Gabriel file: stop and ask, don't add it on Gavin's branch.

---

## 12. Build steps for Claude Code

Stop after each step so the owner can check it in the browser before moving on.

1. **Setup (Gabriel):** create the folder structure in §8, a README skeleton, and the empty data files.
2. **Research (either):** research the Fiddes USA catalog, competitors, and the finish types for the Which Finish page. Present the list. **Wait for approval.**
3. **Shared design pieces first (Gabriel):** CSS variables from §5, then the top bar, sidebar + mobile dropdown, footer, button, winner badge, accordion, placeholder card, hard wax oil vs. poly box, and the data loader. Check them on one test page at 375/768/1280.
4. **Pages, one at a time in priority order:**
   - Gavin: `products.json` for Hard Wax Oil → comparison page → quick verdict page → Wax Polish → remaining approved product lines
   - Gabriel: Home → Which Finish? (with `finishes.json`) → Why Hard Wax Oil → About
   - Check each page against its "Done when" before starting the next.
5. **Merge and publish:** merge both branches into `main`, turn on GitHub Pages, and check on a real phone.
6. **Prototype check (before 12/7):** run the content test below, then usability testing.
7. **Final (by 12/14):** verify every value, apply Tom's answers, fix testing problems, finish the README.

### Development habits (required)
1. **Keep content separate from code.**
   - Text, lists, and settings live in `data/*.json`; pictures go in `images/` with consistent names. Pages read from the data files.
   - **Test it:** add one new product to `products.json` (or one finish to `finishes.json`) and confirm it appears on the site without editing any other file.
2. **Keep CLAUDE.md up to date.** Update it whenever a decision changes, and update the **Current status** section (what's built, what's next, known issues) at the end of every work session.
3. **Create a README.md** for people (Tom, the teacher, whoever maintains it next):
   - What the site is and who it's for
   - How to view it and where it's hosted
   - How to update content step by step, written for a non-programmer (which data file to edit, with an example)
   - Folder structure, the list of images still needed, and the date of last update

---

## 13. Test plan

> **Status:** first session run 12/15 with the draft tasks below (results at the end of this section).

- **Who tests:** 3–5 people who match real users (DIYers or handymen, not classmates). *Testers: TBD.* Tom tests separately for content and accuracy.
- **Devices:** testers' own phones, plus one desktop.
- **How to run a session (10–15 min):** say "We're testing the site, not you. Please think out loud." Give one task at a time. Don't help or point. Note hesitations, wrong taps, and confusion. Finish with a few questions.

**Draft tasks:**
| # | Task (read to tester) | Success looks like |
|---|---|---|
| 1 | "In 10 seconds, tell me what this site is for." | Says it compares wood finishes |
| 2 | "You're refinishing a dining table. Find which finish you should use." | Uses the picker and lands on a finish |
| 3 | "Find the best hard wax oil brand, and go to where you'd buy it." | Reaches the verdict and clicks the product link |
| 4 | "Which hard wax oil dries fastest?" | Finds it in the drying time dropdown in under 30 seconds |
| 5 | "Why would someone pick hard wax oil over polyurethane?" | Opens the box or the Why page and explains one reason |
| 6 | "Who made this site, and are they connected to any brand?" | Finds the disclosure or the About page |

**What to measure:** task success (alone / with a hint / not completed), time on task 3, problems seen (confusion, wrong taps, unreadable text), and 1–5 ratings (easy to use, looks professional, would use it again).

**Results log** (fix the problems most testers hit first):
**Session 1 (12/15, 1 tester, her own phone, run by Gabriel):** tasks 1, 3, 4 and 5 done alone (task 3 about 1 minute, not timed exactly); task 2 done alone after some looking around, but she used a brand comparison and named wax polish instead of using the Which Finish picker; task 6 needed a hint (pointed to the bottom of the page). Ratings: easy to use 4.5/5, looks professional 5/5, would use again 5/5. Most confusing part, in her words: the fast questions during the test, not the site.

| Problem found | Testers who hit it | Fix | Retested? |
|---|---|---|---|
| Didn't find the "Which Finish Should I Use?" picker for a "which finish for my table" question; went to a brand comparison instead | 1 of 1 | Each home button now has a one-line hint ("Not sure what type of finish you need? Start here."); Compare and Best Brands show "Not sure which type of finish you need? Find the right finish for your project →" under the finish dropdown | Not yet |
| Needed a hint to find the Fiddes USA disclosure (footer only) | 1 of 1 | The disclosure line now also shows under the headline on the home page, with a "More about us" link | Not yet |

---

## 14. Not yet decided (team)

- Test plan details (§13): testers and final tasks
- Heading font sizes and spacing scale
- Check that the name "Grain & Finish" isn't already taken

### Decided

- **12/15 (Gabriel):** Claude's draft text is **approved**: home teaser and "Finishes we compare" heading, `hwoBox.body`, the Why Hard Wax Oil page, and About "Who made this site".
- **12/15:** "No winner yet" criteria finished: where the published facts show no product is better (overlapping cost or coverage, application methods, grit steps, some sheen/tint/abrasion cases), the verdict is now **Tie** (14 changed). Where makers don't publish the figure or no independent test exists, `winner` stays `null` and the badge now reads **"Not enough data"** (`comparison-pages.json` `noVerdict`); inventing a winner would break §6. No criterion winner or Best Overall changed.
- **12/15 (Gabriel):** Tom can't approve a disclosure in time, so Claude wrote one (`site.json` `disclosure`, shown in the footer and on About): "Grain & Finish was built for Fiddes USA, which sells some of the products we compare. We pick winners by the same published rules for every brand, and we say so when a competitor is better." Tom can change it later (README, Example 5).
- **12/15 (Gabriel):** Hard Wax Oil durability stays **Fiddes** (after the Peak Oak correction). **Rustins Danish Oil stays** in the comparison with its UK price. Fiddes Danish Oil coats stay "3 interior, 4 exterior".
- **12/13:** Wax Polish compares **US Briwax Original** (Briwax International, Inc.; 60–90% toluene; Rockler $39.99 per 16 oz) instead of Rustins' UK Briwax Wax Polish, because the site is for US buyers. **Gavin's Claude Code: apply `research/wax-verification.md` section 6** (new product entry and verdicts; projected Fiddes 2, Briwax 0). Still needed: the US directions, colors and sizes from briwax.com, read in a browser (it blocks automated requests).

- **12/10:** **Durability added as criterion 15** (§7): resistance to water, stains, solvents and scratches, judged from independent tests, since makers don't publish comparable figures. Applies to all five comparisons. **Gavin's Claude Code: add `durability` to `criteria.json` and a `durability` verdict to every category in `products.json`, using `research/unpublished-criteria.md`.**
- **12/10:** Hard Wax Oil aesthetics goes to Fiddes as a judgment call (§6); the verdict text says the tests disagreed.
- **12/7:** "Stain" is fine in visible text when it means spills marking the wood ("stain resistance", "resists stains"). The "finish, not stain" rule (§3) is about calling a product a stain.
- **12/8:** Best Overall tie rule changed: ties now go to the **cheaper product**; if no product is clearly cheaper, it's a tie with no Best Overall. Fiddes no longer gets ties. Full rule in §7. **Gavin's Claude Code: re-apply this to every category's `bestOverall` in `products.json`; it changes Shellac, where all seven products tie at zero wins and Cost has no winner.**
- **12/6:** Best Overall = most category wins (tie rule since changed, see 12/8).
- **12/6:** Fiddes product links look the same as competitor links (same button style).
- **12/6:** Finish type ids are the finish name in lowercase with hyphens (`hard-wax-oil`, `wax-polish`). The `id` in `data/finishes.json` and the category `id` in `data/products.json` must match exactly, because the sidebar links to `compare.html?finish=<id>`.
- **12/6:** In `products.json`, a spec the manufacturer doesn't publish has `"value": null`; the page shows "Not published". Use `GF.specValue()` from `js/layout.js` to show any spec value with its status label and source link.

## 15. Ask the client (Tom)

1. **Disclosure:** your interview notes say the site should have "no relation to Fiddes." The site is meant to recommend Fiddes, though, and the FTC's review rules say a site controlled by a business can't present itself as independent. **Is a short disclosure line in the footer OK, and what wording?**
2. **Product lines:** confirm the list of Fiddes products the site should cover, and **which products you most want to sell.**
3. **Updates:** after December, will you update the site yourself (prices, products)? If so, the README will walk you through it.
4. **Click tracking:** do you want tracking tags on Fiddes links so you can see how many visitors the site sends you?
5. **Photos:** can you send Fiddes product photos and use-case photos for the site?
6. **Accuracy check:** please review the Fiddes specs, prices, and any claims before the final (12/14).
7. **Launch:** after the class, do you want a custom domain or a different host?

---

## Appendix: key decisions from the spec interview (12/3)

- Home has three buttons, one per visitor need: full comparison (A), which finish type (B), quick best brand (C). C is the short version of A.
- Tom's only stated goal: a credible link to send to customers.
- Handymen use the same pages as DIYers.
- Option C on scope: every product line researched and built for the prototype; unchecked values labeled "Not verified yet."
- Hard wax oil is recommended over poly site-wide; the only exception is a short, honest "When poly might make sense" section.
- No polyurethane in brand comparisons; poly appears on the Which Finish page and the Why Hard Wax Oil page.
- "Finish" in visible text; "stain" in titles and meta descriptions for search.
- Videos and DIY Tutorials are combined into one stretch feature.

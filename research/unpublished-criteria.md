# Decisions for criteria the makers don't publish

**Status:** decided by Claude Code in Gabriel's session, 2026-12-08, at Gabriel's request ("search customer reviews, comparison sites and other reviews, weigh them, and make a decision"). **Gabriel to approve.** Not yet applied: the verdicts live in `data/products.json`, which is Gavin's file. **Gavin's Claude Code: apply these to `products.json` once Gabriel approves**, keeping your own wording style, and redo `bestOverall` with the 12/6 rule.

**Scope:** all five compared finish types: Hard Wax Oil, Wax Polish, Danish Oil (`penetrating-oil`), Exterior Wood Oil and Shellac. Same method for each.

## Summary of results

| Finish type | Before | After these decisions | Best Overall |
|---|---|---|---|
| Hard Wax Oil | Rubio 3, Fiddes 2, Osmo 0 | **Rubio 5, Fiddes 3, Osmo 2** (rechecked 12/10; aesthetics to Fiddes as a judgment call) | Rubio Monocoat (unchanged) |
| Wax Polish | Fiddes 2, Briwax 0 | **Fiddes 3**, Briwax 0 (12/10 correction: ease of application) | Fiddes (unchanged) |
| Danish Oil | Watco 2, Fiddes 1 | Watco 2, Fiddes 1 | Watco (unchanged) |
| Exterior Wood Oil | Rubio 2, Fiddes 1, Osmo 0 | **Rubio 4** (adds odor and curing time), Fiddes 1, Osmo 0 | Rubio Monocoat (unchanged) |
| Shellac | all 0 | **Zinsser 1**, all others 0 | **Zinsser Bulls Eye** (was Fiddes by the old tie rule) |

Tie rule (changed 12/8): ties on wins go to the cheaper product; if none is clearly cheaper, it's a tie with no Best Overall.

For Wax Polish, Danish Oil, Exterior Wood Oil and Shellac, online evidence is much thinner than for hard wax oil: few independent tests, and almost no reviews of the Fiddes, Rustins, Liberon or Osmo exterior products. Where evidence was missing or split, the verdict stays "no winner" rather than guessing.

## How the evidence was weighed

1. **Independent side-by-side tests** (Australian Wood Review, Fine Woodworking, Peak Oak, Flooring Around, The Wood Whisperer) count most.
2. **Woodworking forums** (Sawmill Creek, UK Workshop, Fine Woodworking forum) next.
3. **Retailer and customer reviews** next; retailer-hosted reviews may be curated, and one review aggregator flagged many Osmo reviews as unreliable.
4. **Manufacturers' claims about their own products** count least, except for plain facts like a published cure time.

A criterion gets a winner only when one product is **clearly ahead** on the evidence. Otherwise it's a tie (which counts for no one under the 12/6 rule). Where a value comes from a review or retailer rather than the maker, it should be `"verified": false` with its source.

**Limit:** this session's network could not open the test articles themselves, only search-engine summaries of them. Each finding below should be checked against the full article before the final (12/14).

---

# Hard Wax Oil

## Decisions

| Criterion | Before | Decision | Confidence |
|---|---|---|---|
| Ease of application | No winner | **Tie: Fiddes and Osmo** (Rubio last) | Medium |
| Aesthetics | No winner | **Tie: Fiddes and Rubio** (Osmo last) | Low–medium |
| Sanding scratches | No winner | **Osmo** | Low–medium |
| Odor | No winner | **Rubio Monocoat** | Medium–high |
| Curing time | No winner (only Rubio published) | **Rubio Monocoat** | High for Rubio and Osmo, medium for Fiddes |
| Abrasion between coats | No winner | **Osmo** | Medium |
| Cost | No winner (no Osmo price) | **Still no winner**: ranges overlap once Osmo is priced | Medium |

Unchanged: drying time (Fiddes), coats (Rubio), coverage (Rubio), sheen levels (Fiddes), tint options (Rubio), sanding grit and application options (no winner, Gavin's call).

### 12/10 check against the full articles (Gabriel's session)

All four tests were read in full this time (Australian Wood Review's test and its separate Fiddes review, Fine Woodworking, Peak Oak, and both Flooring Around articles). Weighting: **Australian Wood Review and Fine Woodworking count most** (independent magazines, method published); **Peak Oak** is a flooring retailer's own test (medium); **Flooring Around** gives scores with no method details and reads like general marketing (low). Note: Fine Woodworking and Australian Wood Review tested Osmo Polyx-Oil Original (3032/3043), while `products.json` uses the US High Solid version.

| Criterion | 12/8 decision | 12/10 decision | Why |
|---|---|---|---|
| Ease of application | Tie: Fiddes and Osmo | **Osmo** (low–medium) | Fine Woodworking named Osmo its pick, "relatively affordable and very easy to apply", and found Fiddes's brushing "easy to leave streaks… and drips", even with a pad. Australian Wood Review found Fiddes easy, but didn't rank it above Osmo. Rubio: "easy to mix" (AWR) but "not worth the trouble" (FWW). |
| Aesthetics | Tie: Fiddes and Rubio | **Fiddes** (Gabriel's call, 12/10: a judgment call under §6, where Fiddes gets the benefit of the doubt) | Peak Oak judged Fiddes "one of the smoothest and best colour" finishes and AWR found it "nearly as good" as the most even ones. The tests were split, though, and the verdict text must say so. Each has strong independent support: Osmo tied for top sheen, clarity and depth (FWW); Fiddes "one of the smoothest and best colour" (Peak Oak) and "nearly as good" as the most even finishes (AWR); Rubio "exceptional" when buffed (AWR). Against: Fiddes looks like a thin film finish (FWW); Osmo "streaky" (Peak Oak); Rubio too yellow on light woods (FWW). |
| Sanding scratches | Osmo | **Osmo, holds** (low) | AWR: Fiddes "sanding scratches prominent" at its recommended 150 grit, "no more than other products sanded to 150", including Rubio (120–150). Osmo calls for 240, the finest, which AWR recommends for all. The difference comes from each maker's instructions. |
| Odor | Rubio | **Rubio, holds** | AWR: Rubio "very low odour", 0% solvents; Fiddes "pleasant", Osmo "fine", both 30–60% solvents. Caveat: AWR says Rubio's part B contains isocyanates and needs protective equipment (a safety point, not odor). |
| Curing time | Rubio | **Rubio, holds** | Rubio 5 days; Osmo 10–14 days (confirmed on Osmo UK). The Fiddes "7 days" lead is gone (retailer pages now 404), so Fiddes is "Not published" (ask Tom). |
| Abrasion between coats | Osmo | **Tie (no winner)** | Fiddes brushed as instructed needs no denibbing (AWR's Fiddes review); Osmo needs none either. FWW: hard wax oils generally need "no sanding between coats". |
| Cost | No winner | **No winner, holds** | Osmo now $57.99 per 0.75 L (about $0.60 per sq ft for two coats); Fiddes $0.46–$0.55; Rubio $0.37–$0.62 (Pure $0.29–$0.49). Ranges overlap. |

**Result after the 12/10 check: Rubio 5 (coats, coverage, tint options, odor, curing time), Fiddes 3 (drying time, sheen levels, aesthetics), Osmo 2 (ease of application, sanding scratches). Best Overall: Rubio Monocoat.** Aesthetics goes to Fiddes as a judgment call (Gabriel, 12/10); abrasion is a tie; Osmo gains ease of application.

**Suggested verdict text for aesthetics (for Gavin):** "Looks come down to taste, and the tests disagreed: Peak Oak rated Fiddes one of the smoothest and best-colored finishes, Fine Woodworking put Osmo at the top for sheen and clarity, and Australian Wood Review found Rubio exceptional when buffed. We give it to Fiddes for its smooth, even, light-colored finish, which two of the tests praised."

Not counted toward any criterion, but worth knowing for the comparison page: in durability tests, **Fiddes did very well**: one of the two standouts for water and stain resistance in Fine Woodworking, close behind Rubio in AWR's scratch test, unaffected by acetone, and free of marks in Peak Oak's stain tests. Osmo was ruined by acetone and least scratch-resistant in AWR.

**Sources read in full:**
- Australian Wood Review, Tried & Tested: 8 Hardwax Oils (May 2025): https://www.woodreview.com.au/tools-and-equipment/tried-and-tested-8-hardwax-oils
- Australian Wood Review, Fiddes Hard Wax Oil review (June 2024): https://www.woodreview.com.au/tools-and-equipment/fiddes-hard-wax-oil
- Fine Woodworking, Testing Hard-Wax Oil Finishes (June 2024): https://www.finewoodworking.com/2024/06/24/testing-hard-wax-oil-finishes
- Peak Oak, Best Oak Floor Finishes: The Definitive Test: https://www.peakoak.co.uk/guides/best-oak-floor-finishes-the-definitive-test/
- Flooring Around, Which Finish Is The Best? (May 2025): https://www.flooringaround.co.uk/article/which-finish-is-the-best-we-test-the-leading-four-hardwax-oil-finishes
- Flooring Around, Hard Wax vs Poly Shootout (June 2025): https://www.flooringaround.co.uk/article/hard-wax-vs-poly-shootout-rubio-monocoat-osmo-finishing-test

The 12/8 reasoning below is kept for the record; where it differs from this table, **this table wins**.

### Ease of application: tie, Fiddes and Osmo
- **Fiddes:** Australian Wood Review's reviewer found it "applies easily" and dries exceptionally quickly; UK Workshop users call both Fiddes and Osmo easy to apply. Against it: Fine Woodworking found that brushing (as Fiddes instructs) makes it easy to leave streaks and drips at edges, and Peak Oak found it "thick" yet "quite runny".
- **Osmo:** ready to use, with a longer, more forgiving working window (Walnutry); Woodcraft reviewers call it easy. Against it: Peak Oak's sample came out "quite streaky" and uneven.
- **Rubio Monocoat:** a two-part mix with a 4–6 hour pot life, wiped off after 15–20 minutes; Fine Woodworking judged the two-part products "not worth the trouble", and blotchiness on absorbent woods is the most common customer complaint. Its single coat helps, but that's already counted under "coats".
- **Why a tie:** Fiddes and Osmo each have praise and one independent test against them; neither is clearly ahead. Rubio is clearly behind.

### Aesthetics: tie, Fiddes and Rubio
- **Fiddes:** Peak Oak's floor test found it had "one of the smoothest and best colour" finishes; Australian Wood Review says it "looks and feels beautiful". Fine Woodworking notes it looks like a thin film finish, close to wipe-on poly, unlike the other hard wax oils; some buyers will like that, others want the "oiled" look.
- **Rubio Monocoat:** Flooring Around's test gave it top marks for looks, a "velvet-like" finish that made the grain glow; Australian Wood Review recommends it for a richer, more oiled look. Against it: very flat matte only, can yellow slightly on pale woods (Basschat), and blotchiness complaints.
- **Osmo:** Peak Oak's sample was streaky and uneven. (The Wood Whisperer's "best looking" pick was Osmo 2K, a different Osmo product, so it isn't counted.)
- **Why a tie:** looks are taste, and the independent praise is split between Fiddes and Rubio. Note: §6 lets Fiddes get the benefit of the doubt on judgment calls. Gabriel may choose to apply that here and give it to Fiddes; this file doesn't, because the evidence for Rubio is as strong as for Fiddes.

### Sanding scratches: Osmo
- Australian Wood Review's test found Fiddes's sanding scratches "prominent" when sanded to Fiddes's own 150 grit, and said 240 would have been better.
- Rubio recommends the coarsest grit (120) and warns that any sanding flaws are highlighted, especially with its colored oils.
- Osmo calls for the finest prep of the three (180–240 grit on furniture), the range the reviewer recommended. One forum user says scratches still show under Osmo, but that's a single anecdote against a test.
- **Why Osmo:** the only test evidence goes against Fiddes, and Osmo's own instructions avoid the cause. Low–medium confidence.

### Odor: Rubio Monocoat
- Rubio Oil Plus 2C is 0 g/L VOC and solvent-free (Australian Wood Review's drying test confirms no solvent); customers report "virtually no smell" or a smell that fades.
- Osmo: faint or mild, odorless once dry, under 450 g/L VOC.
- Fiddes: its page says to ventilate "extremely well", one retailer lists it as very high VOC, its safety data sheet lists 30–60% naphtha, and a customer warns the fumes are unpleasant. (Australian Wood Review called its odor "fine".)

### Curing time: Rubio Monocoat
- Rubio: 5 days (80% in 48 hours), from its data sheet (already in `products.json`).
- Fiddes: about 7 days ("Cure in 7 Days"), from a retailer listing (Craftsman Hardware); no Fiddes data sheet gives it. `verified: false`.
- Osmo: about 10–14 days, from Osmo UK's own FAQ (other Osmo documents say 2–4 weeks).

### Abrasion between coats: Osmo
- Osmo: no sanding or primer between coats (its data sheet, already in `products.json`).
- Fiddes: Australian Wood Review found the coats dry slightly textured and need denibbing (a light sand) before the second coat.
- Rubio: one coat, so this doesn't apply (`n/a` for Rubio). Its one-coat advantage is already counted under "coats".

### Cost: still no winner
- Osmo Polyx-Oil 3043 Clear Satin 0.75 L is $53.99 at Rockler (search snapshot, `verified: false`). At Osmo's ~258 sq ft per litre per coat, that is about $0.28 per sq ft per coat, about $0.56 for two coats.
- Fiddes: about $0.46–$0.55 for two coats. Rubio: about $0.37–$0.62 for its one coat.
- The ranges overlap, so no one is clearly cheapest.

## Result for Hard Wax Oil with these decisions

| Product | Criteria won | Wins |
|---|---|---|
| Rubio Monocoat Oil Plus 2C | Coats, coverage, tint options, odor, curing time | **5** |
| Fiddes Hard Wax Oil | Drying time, sheen levels | **2** |
| Osmo Polyx-Oil | Abrasion between coats, sanding scratches | **2** |

Ties (count for no one): ease of application, aesthetics. No winner: cost, sanding grit, application options.

**Best Overall stays Rubio Monocoat, and its lead grows from 3–2 to 5–2.**

## Sources
- Australian Wood Review, Tried & Tested: 8 Hardwax Oils (2024): https://www.woodreview.com.au/tools-and-equipment/tried-and-tested-8-hardwax-oils
- Australian Wood Review, Fiddes Hard Wax Oil review: https://www.woodreview.com.au/tools-and-equipment/fiddes-hard-wax-oil
- Fine Woodworking, Testing Hard-Wax Oil Finishes (2024): https://www.finewoodworking.com/2024/06/24/testing-hard-wax-oil-finishes
- Peak Oak, Best Oak Floor Finishes: The Definitive Test: https://www.peakoak.co.uk/guides/best-oak-floor-finishes-the-definitive-test/
- Flooring Around, Hard Wax vs Poly Shootout: https://www.flooringaround.co.uk/article/hard-wax-vs-poly-shootout-rubio-monocoat-osmo-finishing-test
- The Wood Whisperer, hardwax oil comparison: https://thewoodwhisperer.com/videos/step-aside-rubio-the-game-has-changed-hardwax-oil-comparison/
- Walnutry, Rubio Monocoat vs Osmo vs Odie's: https://walnutry.com/blogs/journal/rubio-monocoat-vs-osmo-vs-odies-hard-wax-oil-walnut
- Basschat, Rubio Monocoat vs Osmo PolyX: https://www.basschat.co.uk/topic/525084-rubio-monocoat-vs-osmo-polyx/
- UK Workshop, Fiddes Hardwax oil: https://www.ukworkshop.co.uk/threads/fiddes-hardwax-oil.39448/
- Sawmill Creek, Hardwax Oil Finishes: https://sawmillcreek.org/threads/hardwax-oil-finishes.295204/
- Amazon UK, Fiddes Hard Wax Oil customer reviews: https://www.amazon.co.uk/Fiddes-Clear-Satin-2-5ltr-Fiddes/dp/B01MYEMWPI
- Woodcraft, Osmo Polyx-Oil customer reviews: https://www.reviews.io/product-reviews/store/woodcraft/170344
- Houzz, Rubio Monocoat issues: https://www.houzz.com/discussions/5246883/rubio-monocoat-issues
- Rubio Monocoat USA, What is hardwax oil (sanding flaws): https://www.rubiomonocoatusa.com/blogs/blog/what-is-hardwax-oil
- Osmo UK, curing time FAQ: https://osmouk.com/faq/application/what-is-the-curing-time-for-your-products/
- Craftsman Hardware, Fiddes hard wax oil listing (cure in 7 days): https://craftsmanhardware.com.au/fiddes-interior-hardwax-oil-tinted-light-oak-interior-timber-oil
- Rockler, Osmo Polyx-Oil 3043 0.75 L: https://rockler.com/osmo-polyx-oil-clear-satin-3043-0-75l


---

# Wax Polish (Fiddes Supreme Wax Polish vs Briwax Wax Polish)

> **12/12:** Wax Polish was verified and the toluene question answered: see `research/wax-verification.md`. The current UK Briwax Wax Polish has **no toluene** (Feb 2025 safety data sheet; "Paraffinic" odour), so odor stays no winner for it. Open question there: whether a US site should compare the **US Briwax Original** (toluene) instead.

> **CORRECTION 12/10 (Gabriel's session):** the 12/8 Wax Polish findings below came from search summaries that **mixed up products**. Fine Woodworking's wax test, read in full on 12/10 (https://www.finewoodworking.com/project-guides/finishing/which-waxes-work-best), actually says:
> - **Fiddes Supreme Wax Polish:** "a fairly strong mineral spirits smell"; "soft and slippery… dries fast"; "easy to buff out as long as the coating was thin"; "a slightly above-average sheen".
> - **Briwax Original:** "the strongest smelling wax, probably from its toluene solvent"; "hard to apply evenly, which meant that buffing out took more effort"; "one of the highest shines".
> - "Difficult to apply in a thin layer" was said of **Mylands**, and "the lowest shine" of a different wax, not of Fiddes or Briwax.
> - Overall: "There wasn't a substantial difference in the final appearance of the test boards." The test did not measure durability.
>
> **Revised Wax Polish decisions (12/10):**
> | Criterion | 12/8 | 12/10 | Why |
> |---|---|---|---|
> | Ease of application | Tie | **Fiddes** (low) | Fiddes was easy to buff when applied thinly; Briwax Original was hard to apply evenly and took more effort to buff. Caveat: the test used Briwax Original, the predecessor of the compared Briwax Wax Polish. |
> | Aesthetics | No winner | **Tie** | "No substantial difference in the final appearance." |
> | Odor | No winner yet | **No winner yet** (unchanged) | Briwax Original was the strongest smelling, but Fiddes also had "a fairly strong mineral spirits smell", which contradicts Fiddes's "virtually odour free" claim. The current Briwax Wax Polish is a "new formula" with reduced hazards, so the Original's toluene smell may not apply. Still pending Rustins' data sheet. **Gavin: add a note to Fiddes Supreme's odor value that Fine Woodworking found a fairly strong mineral spirits smell.** |
> | Durability | — | **No winner** | No comparative test. |
>
> Wax Polish result: **Fiddes 3 (drying time, coats, ease of application), Briwax 0. Best Overall: Fiddes.**

*12/8 notes (superseded where they differ):*


| Criterion | Decision | Confidence |
|---|---|---|
| Ease of application | **Tie** | Medium |
| Aesthetics | **No winner** (evidence conflicts) | — |
| Odor | **No winner yet**; likely Fiddes, pending one check (below) | — |
| Sanding scratches | **N/A for this product type** | High |
| Cost | **No winner** (no US price for the compared Briwax) | — |

- **Ease of application, tie:** Fine Woodworking's wax test found both hard to apply in a thin layer and both very fast-drying.
- **Aesthetics, no winner:** search summaries of the same Fine Woodworking test disagree on whether Briwax gave the lowest or one of the highest shines. Restorate (retailer) says Fiddes gives a higher sheen; others describe Briwax's soft satin luster. Too contradictory to call; read the full article before the final.
- **Odor, no winner yet:** Fine Woodworking called Briwax Original "the strongest smelling wax", from its toluene; Fiddes says Supreme is "virtually odour free" and toluene-free, and Restorate agrees. **But the product Gavin compared is Rustins' current "Briwax Wax Polish"**, which retailers call a "new formula" with reduced hazards, and it isn't clear whether it still contains toluene. Check Rustins' data sheet for it (https://www.rustins.ltd/images/files/2867-PDS-BriwaxWaxPolish_PDS25.pdf). If it contains toluene, **Fiddes wins odor**.
  - **Checked 12/8 (Gabriel's session), not settled:** every data sheet found is for **Briwax Original**: toluene about 70–81% (Rustins SDS revised Aug 2023: https://www.rustins.ltd/images/files/1751-SDS-BriwaxOriginalWax_SDS.pdf; Wickes copy: https://media.wickes.co.uk/is/content/wickes/GPID_1000083056_COSHH_0). No sheet for the compared "Briwax Wax Polish" could be read: Gabriel's session can't reach rustins.ltd. **Gavin's Claude Code (rustins.ltd is allowed there): open the Briwax Wax Polish data sheet above and check for toluene (CAS 108-88-3).**
- **Sanding scratches, N/A:** wax polish is usually applied over an existing finish or for refreshing, not as the first coat on freshly sanded wood, so sanding scratches aren't a property of the wax. Show "N/A for this product type" (§7).
- **Cost, no winner:** the US Briwax prices found (about $30 per 16 oz at Walmart) are for Briwax Original or Toluene Free, not the compared product.

Result: unchanged, **Fiddes 2, Briwax 0; Best Overall Fiddes.**

---

# Danish Oil (Fiddes, Rustins, Watco)

| Criterion | Decision |
|---|---|
| Ease of application | **No winner** (no evidence on Fiddes or Rustins) |
| Aesthetics | **No winner** (no evidence on Fiddes or Rustins) |
| Sanding scratches | **No winner** (no evidence for any) |
| Odor | **No winner** |
| Curing time | **No winner**, but add Watco's value |

- **Watco:** Home Depot reviewers call it easy and "foolproof"; one guide calls it the most forgiving penetrating oil. Against it: several reviews say the smell is strong and lingers (one forum user still smelled it after two weeks), and waiting too long to wipe off the second coat leaves it gummy.
- **Fiddes and Rustins Danish Oil:** no independent reviews or tests found. Rustins is described only as fast-drying with a satin finish.
- **Why no winners:** with nothing on two of the three products, Watco isn't shown to be *ahead*, only reviewed. Odor: Watco's lingering smell vs Fiddes's "ventilate extremely well" vs nothing for Rustins.
- **Curing time value to add:** Watco cures fully in about 3 days (Rust-Oleum product support, via Home Depot Q&A; `verified: false`). Fiddes and Rustins still publish none, so no winner.

Result: unchanged, **Watco 2, Fiddes 1; Best Overall Watco.**

---

# Exterior Wood Oil (Fiddes, Rubio Hybrid Wood Protector, three Osmo oils)

| Criterion | Decision | Confidence |
|---|---|---|
| Odor | **Rubio Monocoat** | Medium |
| Ease of application | **No winner** | — |
| Aesthetics | **No winner** | — |
| Sanding scratches | **No winner** | — |

- **Odor, Rubio:** Rubio's data sheet gives 0 g/L VOC, and a Festool forum user describes it as "almost stink free". Osmo's three oils are "faint or mild" but 250–500 g/L VOC by their own sheets. Fiddes publishes nothing. 0 g/L is the lowest possible, so no product can beat it.
- **Ease of application, no winner:** Fiddes Exterior High Build is "thinner… quicker and easier to apply" (Decorators Forum review, 4.6/5), but needs at least three coats with sanding between. Rubio is one application, but needs a cleaner first and an accelerator mixed in; Amazon reviewers call it easy. Osmo: manufacturer material only. Advantages point in different directions.
- **Aesthetics, no winner:** one blog calls Rubio Hybrid "the most beautiful exterior wood finish"; one Amazon reviewer found it "extremely yellow". Nothing independent on Fiddes or Osmo's looks.

Result: **Rubio 3 (coats, tint options, odor), Fiddes 1 (drying time), Osmo 0; Best Overall Rubio Monocoat (unchanged).**

---

# Shellac (Fiddes Transparent Polish, Zinsser Bulls Eye, five Liberon polishes)

**Redone 12/8** after Gabriel asked for the missing Shellac *data*, not only the subjective criteria. Most new values come from retailer listings, Liberon's product guide and product instruction sheets, so they should go in as `"verified": false` with the source shown.

## New values to add to `products.json`

| Product | Criterion | Value | Source |
|---|---|---|---|
| Fiddes Transparent Polish | Abrasion between coats | Yes: flatten with P320–400 grit between coats | Priory Polishes |
| Fiddes Transparent Polish | Curing time | About 7 days before burnishing to a high gloss | Priory Polishes |
| Fiddes Transparent Polish | Coats (note) | A UK retailer says at least 3, up to 6; Fiddes USA says 2 on hardwood (keep Fiddes USA's figure, add the note) | AG Woodcare |
| Liberon Easy French Polish | Curing time | At least 7 days before burnishing | Liberon product sheet (via Priory Polishes) |
| Liberon Button Polish | Drying time | About 30 minutes; recoat after 30 minutes | Wood Finishes Direct |
| Liberon Button Polish | Coats | 3–10 coats | Wood Finishes Direct |
| Liberon Button Polish | Coverage | Up to 8 sq m per litre (about 86 sq ft) | Wood Finishes Direct |
| Liberon Black Polish | Drying time | About 30 minutes | Wood Finishes Direct |
| Liberon Black Polish | Coverage | Up to 8 sq m per litre (about 86 sq ft) | Wood Finishes Direct |
| Liberon Special Pale French Polish | Drying time | 10–20 minutes | Liberon instruction sheet (via Manualzz) |
| Liberon Special Pale French Polish | Coverage | 500 ml covers about 2–3 sq m (about 43–65 sq ft per litre) | Liberon instruction sheet (via Manualzz) |
| Liberon Garnet Polish | Drying time | About 1 hour to touch dry (Liberon's figure for its French polish range) | Liberon Product Guide 2024 |

Note: Liberon's own guide gives about 1 hour to touch dry for the whole French polish range, while retailers give 30 minutes for Button and Black and the Special Pale sheet gives 10–20 minutes. Show each product's own figure with its source.

**Still not found (stay "Not published"):** odor for every shellac product. All are alcohol-based (Zinsser's safety data sheet lists about 56% ethanol), but no sheet found describes the smell, and the Liberon safety data sheets couldn't be read from here. Sanding grit (prep) for Fiddes. Sheen levels for Fiddes and the Liberon polishes: they build gloss with more coats and burnishing rather than coming in fixed levels.

## Verdicts

| Criterion | Before | Decision | Confidence |
|---|---|---|---|
| Number of coats | No winner | **Zinsser Bulls Eye**: "1 or more light coats" for woodwork, against 2+ for Fiddes, 3–4 for Liberon Easy and 3–10 for Liberon Button | Medium |
| Drying time | Tie (Fiddes, Zinsser) | **Tie**: Fiddes (20–30 min), Zinsser (30 min), Liberon Button and Black (30 min) and Special Pale (10–20 min) are all about 30 minutes or less, from different kinds of sources | Medium |
| Coverage | No winner | **No winner**: Zinsser (106–159 sq ft per litre) overlaps Liberon Easy (86–129) | Medium |
| Abrasion between coats | No winner | **Tie**: Fiddes, Zinsser and Liberon Easy all call for a light sanding or steel wool between coats | Medium |
| Curing time | No winner | **No winner**: Zinsser's 24 hours and the 7-day figures for Fiddes and Liberon Easy measure different things (Zinsser's is its cure time; the others are the wait before burnishing) | Medium |
| Cost | No winner | **No winner**: Fiddes is cheapest only at its sale price ($19 per litre; regular $47.70). At regular prices Zinsser (about $27–$36 per litre) is cheaper. Liberon has no usable US price | Medium |
| Ease of application | No winner | **No winner** among the brush-on products; the four traditional Liberon polishes (mop or rubber only) are clearly hardest | Medium |
| Odor, aesthetics, sanding scratches | No winner | **No winner** (no usable evidence) | — |

## Result

**Zinsser Bulls Eye 1 win (coats); every other product 0. Best Overall: Zinsser Bulls Eye Shellac**, a competitor, on a single criterion and partial data.

This replaces the old result (all seven at 0 wins, Fiddes by the old tie rule). Even without the coats win, the new 12/8 tie rule would not have given it to Fiddes: with all seven tied and no Cost winner, the result would be a tie with no Best Overall.

---

## More sources (Wax Polish, Danish Oil, Exterior Wood Oil, Shellac)
- Fine Woodworking, Which Waxes Work Best?: https://www.finewoodworking.com/project-guides/finishing/which-waxes-work-best
- Restorate, Wax Polishes – Which Should I Use?: https://restorate.co.uk/blogs/product-spotlight/wax-polishes-which-should-i-use
- Rustins, Briwax Toluene Free (lower-odour version of Briwax Original): https://www.rustins.ltd/briwax/our-products/oils/briwax-toluene-free
- OnBuy, "New Formula" Briwax Wax Polish listing: https://www.onbuy.com/gb/p/new-formula-briwax-wax-polish-medium-brown-p7-400g~p219960700/
- Walmart, Briwax Original 16 oz listing: https://www.walmart.com/ip/Briwax-Original-Furniture-Wax-16-Oz-Clear/751557038
- Home Depot, Watco Danish Oil customer reviews: https://www.homedepot.com/p/reviews/Watco-1-Pint-Danish-Oil-in-Natural-265503/203164644/1
- Scroll Saw Village, Watco Danish Oil cure time: https://www.scrollsawvillage.com/forums/topic/45823-watco-danish-oil-cure-time
- Composite Paint, Watco review: https://compositepaint.com/brands/watco/
- Festool Owners Group, Rubio Hybrid Wood Protector: https://festoolownersgroup.com/threads/rubio-hybrid-wood-protector.68462/
- Amazon, Rubio Monocoat Hybrid Wood Protector reviews: https://www.amazon.com/Rubio-Monocoat-Hybrid-Protector-Chocolate/dp/B0B4PGMM5R
- Big Living Little Footprint, Rubio Hybrid Wood Protector review: https://www.biglivinglittlefootprint.com/rubio-monocoat-hybrid-wood-protector-review/
- Decorators Forum, Fiddes High Build Wood Oil review: https://www.thedecoratorsforum.com/?p=1019784
- Ardec, Osmo exterior product cheat sheet: https://ardec.ca/media/catalog/documents/Exterior_Product_Cheat_Sheet.pdf
- Fine Woodworking, Bulls Eye French Polish review (a different Zinsser product; not counted): https://www.finewoodworking.com/2005/02/01/bulls-eye-french-polish-review
- Priory Polishes, Fiddes Transparent Polish: https://priorypolishes.co.uk/product/fiddes-transparent-polish/
- Wood Finishes Direct, Liberon Button Polish: https://www.wood-finishes-direct.com/product/liberon-button-polish
- Wood Finishes Direct, Liberon Black Polish: https://www.wood-finishes-direct.com/product/liberon-black-polish
- Liberon, Product Guide 2024: https://liberon.co.uk/wp-content/uploads/2024/01/Liberon-Product-Guide-2024-web.pdf
- Manualzz, Liberon Special Pale French Polish instructions: https://manualzz.com/doc/77194612/liberon-special-pale-french-polish-instructions
- Priory Polishes, Liberon Easy French Polish product sheet: https://priorypolishes.co.uk/wp-content/uploads/2021/03/Easy-French-Polish.pdf
- Priory Polishes, Fiddes Transparent Polish: https://priorypolishes.co.uk/product/fiddes-transparent-polish/
- AG Woodcare, Fiddes Transparent Polish: https://www.agwoodcare.co.uk/products/fiddestransparentpolish/
- Zinsser Bulls Eye Clear Shellac safety data sheet (copy hosted by WCSU): https://www.wcsu.edu/ehs/wp-content/uploads/sites/169/2025/07/Zinsser-Bulls-Eye-Clear-Shellac-Rustoleum.pdf

---

# Second search pass: every remaining gap (12/8)

Gabriel asked for every value that was still unpublished or not found to be searched for, using reputable sources only. Searched: manufacturer pages, data sheets and product guides; established retailers (Wood Finishes Direct, Priory Polishes, Home Depot, Rockler, Woodcraft); and Rust-Oleum's own support answers. Customer reviews were **not** used for these factual values (CLAUDE.md §6 only accepts manufacturer pages, data sheets and retailer listings for specs). All new values are `"verified": false` until someone opens the source (this session's network could only see search summaries).

53 factual gaps were searched: **20 found**, **8 are "N/A for this product type"** rather than missing, and **25 still not found** anywhere reputable.

## Found

| Product | Criterion | Value | Source |
|---|---|---|---|
| Rubio Monocoat Oil Plus 2C | Sheen levels | Matte only, about 4 gloss units at 60° | Rubio Monocoat USA, Wood finish sheens: https://www.rubiomonocoatusa.com/blogs/blog/wood-finish-sheens |
| Watco Danish Oil | Sheen levels | Low sheen, hand-rubbed look | Rust-Oleum answer on Home Depot listing: https://www.homedepot.com/p/203164638 |
| Briwax Wax Polish | Sanding grit | No grit given: surface must be smooth, clean and dry; lightly sand unsealed wood with fine glass paper | Rustins Briwax data sheet (Sept 2025) and info sheet: https://www.rustins.ltd/images/files/2867-PDS-BriwaxWaxPolish_PDS25.pdf, https://www.rustins.ltd/images/files/brochures/InfoSheet-12.pdf |
| Osmo UV-Protection Oil Extra | Curing time | About 10–14 days (Osmo's figure for all its products) | Osmo UK FAQ: https://osmouk.com/faq/application/what-is-the-curing-time-for-your-products/ |
| Osmo Decking-Oil | Curing time | About 10–14 days (same) | Osmo UK FAQ (as above) |
| Osmo Anti-Slip Decking Oil | Curing time | About 10–14 days (same) | Osmo UK FAQ (as above) |
| Liberon Button Polish | Abrasion between coats | Yes: cut back with 0000 steel wool between coats | Liberon Product Guide 2024: https://liberon.co.uk/wp-content/uploads/2024/01/Liberon-Product-Guide-2024-web.pdf |
| Liberon Garnet Polish | Abrasion between coats | Yes: 0000 steel wool between coats | Liberon (as above); Priory Polishes: https://priorypolishes.co.uk/product/liberon-garnet-polish/ |
| Liberon Garnet Polish | Coats | At least 3, depending on wood and finish | Priory Polishes (Liberon text), as above |
| Liberon Black Polish | Abrasion between coats | Yes: rub down with 0000 steel wool after the first two coats | Liberon Product Guide 2024 |
| Liberon Special Pale French Polish | Abrasion between coats | Yes: 0000 steel wool between coats | Liberon Product Guide 2024 |
| Fiddes Transparent Polish | Sheen levels | No fixed levels: gloss builds with coats; burnish after about 7 days for high gloss | Priory Polishes: https://priorypolishes.co.uk/product/fiddes-transparent-polish/ |
| Liberon Easy French Polish | Sheen levels | No fixed levels: natural finish; burnishing cream after 7 days for higher gloss | Liberon product sheet via Priory: https://priorypolishes.co.uk/wp-content/uploads/2021/03/Easy-French-Polish.pdf |
| Liberon Button, Garnet, Black, Special Pale | Sheen levels | No fixed levels: sheen builds with coats; can be left softer or burnished | Liberon Product Guide 2024 |

(Also from the first pass, already in the Shellac section: Liberon drying times and coverage, Button coats, Fiddes Transparent Polish abrasion and hardening time, Liberon Easy hardening time.)

## N/A for this product type (show "N/A for this product type", §7)

| Product | Criterion | Why |
|---|---|---|
| Fiddes Supreme Wax Polish | Curing time | A wax polish is buffed within minutes; it has no cure stage |
| Fiddes Supreme Wax Polish | Abrasion between coats | Applied and buffed, not sanded between coats (fine wire wool is a way to apply it) |
| Briwax Wax Polish | Curing time | Same as above; Rustins' data sheet says buff after about 10 minutes |
| Briwax Wax Polish | Abrasion between coats | Same as above |
| Briwax Wax Polish | Coverage | Rustins' own data sheet lists coverage as "N/A" |
| Rubio Monocoat Oil Plus 2C | Abrasion between coats | One-coat product (already argued in the Hard Wax Oil section) |
| Rubio Monocoat Hybrid Wood Protector | Abrasion between coats | One-coat product; Rubio says there's no sanding between coats |
| Fiddes Supreme Wax Polish & Briwax | Sanding scratches | Already decided N/A in the Wax Polish section |

## Still not found (stay "Not published")

- **Odor, all seven shellac products.** All are alcohol-based (Zinsser's safety data sheet lists about 56% ethanol; a Fiddes safety data sheet that lists "Transparent Polish" as a trade name gives 60–100% ethanol), but no sheet describes the smell. Suggest adding a `note`: "Alcohol-based; no odor description published".
- **Odor:** Briwax Wax Polish, Rustins Danish Oil, Fiddes Exterior High Build Wood Oil.
- **Curing time:** Fiddes Danish Oil, Rustins Danish Oil, Fiddes Exterior High Build Wood Oil, and Liberon Button, Garnet, Black and Special Pale.
- **Abrasion between coats:** Fiddes Danish Oil, Rustins Danish Oil, Watco Danish Oil (the Rust-Oleum sheets don't say; other brands' sheets do, but they can't stand in).
- **Coats:** Liberon Black and Special Pale.
- **Coverage:** Watco Danish Oil (the only figure found is for the 350 VOC version, which isn't the one compared).
- **Sanding grit:** Rustins Danish Oil, Fiddes Transparent Polish.
- **Sheen levels:** Rubio Monocoat Hybrid Wood Protector.
- **US price:** Briwax Wax Polish and Rustins Danish Oil (only UK prices in pounds, and Briwax's US listings are for other Briwax products).

Most of these would only come from the makers. Fiddes's gaps (Danish Oil, Exterior High Build) are best requested from Tom with the technical data sheets.

## Effect on the verdicts

- **Exterior Wood Oil, curing time → Rubio Monocoat.** Rubio's 7 days beats Osmo's 10–14 days; Fiddes publishes none (same approach as the Danish Oil coverage verdict, where Fiddes won while Watco published nothing). Confidence medium-low: if Fiddes's own figure turns up and is shorter, this changes. **Exterior result becomes Rubio 4, Fiddes 1, Osmo 0.**
- **Wax Polish:** curing time, abrasion between coats, coverage and sanding scratches become N/A. No change in wins (Fiddes 2, Briwax 0).
- **Hard Wax Oil, Danish Oil, Shellac:** the new values don't change any verdict (Fiddes still has the most sheen choices in Hard Wax Oil; Danish Oil sheen stays a tie; Shellac abrasion stays a tie).


---

# Durability: new criterion 15 (added 12/10)

Durability = resistance to water, stains, solvents and scratches. Makers don't publish comparable figures, so it's judged from independent tests only. A product wins only if the tests clearly put it ahead.

| Finish type | Decision | Evidence |
|---|---|---|
| **Hard Wax Oil** | **Tie: Fiddes and Rubio Monocoat** (Osmo behind) | **Fine Woodworking:** Fiddes was one of the two standouts for water and stain resistance; Osmo "showed some issues" after 90 minutes. **Australian Wood Review:** water: only Rubio "completely unaffected", with Fiddes among the best overall; acetone: Fiddes and Rubio unaffected, "acetone ruined all… Osmo samples"; scratches: Rubio best, "Fiddes was close behind", Osmo least. **Peak Oak:** Fiddes and Rubio free of marks, Osmo slight orange marks. **Flooring Around** (low weight): Rubio "very high", Osmo "high", Fiddes "medium-high". The two strongest tests split between Fiddes and Rubio, so it's a tie. **CORRECTION 12/13 (Claude, overnight):** Peak Oak was misread. Its 2-hour test left Fiddes and Rubio free of marks (Osmo slight orange marks), but in its 48-hour test washing-up liquid left a **dark, still-visible stain on Rubio** and a greenish mark on Osmo, while Fiddes stayed completely stain-free (Peak Oak names Fiddes and Blanchon its best finishes). With the two strongest tests split and Peak Oak favoring Fiddes, the verdict is now **Fiddes** (medium-low confidence) in `products.json`. Team to review; Best Overall is unchanged (Rubio 5, Fiddes 4, Osmo 2). |
| **Wax Polish** | **No winner** | Fine Woodworking's wax test didn't test durability; no other comparative test found. |
| **Danish Oil** | **No winner** | No head-to-head test. The only test found is a 2006 Fine Woodworking review of Watco alone (water resistance rated poor) on an older formula. |
| **Exterior Wood Oil** | **No winner** | No independent outdoor weathering test of these specific products. (Australian Wood Review's results are for interior Osmo Polyx-Oil, a different product.) |
| **Shellac** | **No winner** | No head-to-head test; general guidance only (shellac has poor water, heat and alcohol resistance). |

**Effect: none of the five Best Overall results change.** Durability adds a tie in Hard Wax Oil and "no winner" elsewhere.

Sources: Fine Woodworking hard-wax oil test and wax test (above); Australian Wood Review test (above); Peak Oak (above); Flooring Around (above); Fine Woodworking, Watco Natural Danish Oil review (2006): https://www.finewoodworking.com/2006/08/01/watco-natural-danish-oil-review


---

## Corrections from Gavin's check (12/10)

When applying these decisions, Gavin's Claude Code opened the cited sources and found two values they don't support. They were **not applied**:
- **Liberon Garnet Polish drying time "about 1 hour"**: the Liberon Product Guide 2024 doesn't give it for Garnet. Stays "Not published".
- **Briwax Wax Polish "lightly sand with fine glass paper"**: the cited Rustins sources don't say it. Stays with no grit.
- **Liberon "0000 steel wool between coats"** is general French polishing advice in Liberon's guide, not a per-product instruction.

These came from search summaries on 12/8, before this session could open the sources directly. Recheck them in the Wax Polish and Shellac verification passes.

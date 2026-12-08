# Decisions for criteria the makers don't publish — Hard Wax Oil

**Status:** decided by Claude Code in Gabriel's session, 2026-12-08, at Gabriel's request ("search customer reviews, comparison sites and other reviews, weigh them, and make a decision"). **Gabriel to approve.** Not yet applied: the verdicts live in `data/products.json`, which is Gavin's file. **Gavin's Claude Code: apply these to `products.json` once Gabriel approves**, keeping your own wording style, and redo `bestOverall` with the 12/6 rule.

**Scope so far:** Hard Wax Oil only (Fiddes Hard Wax Oil, Osmo Polyx-Oil High Solid, Rubio Monocoat Oil Plus 2C). Wax Polish, Danish Oil, Exterior Wood Oil and Shellac come next, with the same method.

## How the evidence was weighed

1. **Independent side-by-side tests** (Australian Wood Review, Fine Woodworking, Peak Oak, Flooring Around, The Wood Whisperer) count most.
2. **Woodworking forums** (Sawmill Creek, UK Workshop, Fine Woodworking forum) next.
3. **Retailer and customer reviews** next; retailer-hosted reviews may be curated, and one review aggregator flagged many Osmo reviews as unreliable.
4. **Manufacturers' claims about their own products** count least, except for plain facts like a published cure time.

A criterion gets a winner only when one product is **clearly ahead** on the evidence. Otherwise it's a tie (which counts for no one under the 12/6 rule). Where a value comes from a review or retailer rather than the maker, it should be `"verified": false` with its source.

**Limit:** this session's network could not open the test articles themselves, only search-engine summaries of them. Each finding below should be checked against the full article before the final (12/14).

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

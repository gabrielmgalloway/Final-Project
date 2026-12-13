# Wax Polish verification

**Session:** 2026-12-12, Gabriel's session (Gabriel away; questions at the end). **Goal:** (1) check every Wax Polish value in `data/products.json` against its source, (2) fill the "Not published" gaps.

`products.json` is Gavin's file, so nothing in it was changed. **Gavin's Claude Code: apply the "Changes for products.json" section once Gabriel approves.**

Sources were opened and read in full from this session (environment `final-project`), on 12/12 unless noted:
- Fiddes Supreme Wax Polish product page: https://fiddesusa.com/shop/wood-finishes/wax/supreme-wax-polish/
- Fiddes Supreme Wax Polish safety data sheet (Revision 4, 29/09/2017, hosted by Wood Finishes Direct): https://www.wood-finishes-direct.com/datasheets/fiddes-wax/SupremeWaxPolishSDS.pdf
- Briwax Wax Polish product page (Rustins): https://www.rustins.ltd/briwax/our-products/waxes/briwax-wax-polish
- Briwax Wax Polish product data sheet (September 2025): https://www.rustins.ltd/images/files/2867-PDS-BriwaxWaxPolish_PDS25.pdf
- Briwax Wax Polish product data sheet (February 2023, older): https://www.rustins.ltd/images/files/2700-PDS-Briwax%20Wax%20Polish%20new%20PDS%20.pdf
- **Briwax Wax Polish safety data sheet (issued 26/02/2025):** https://www.rustins.ltd/images/files/2867-SDS-BriwaxWaxPolish_SDS25.pdf
- Briwax Wax Polish 400 g label (April 2025): https://www.rustins.ltd/images/files/2867-Label-BriwaxWaxPolish400gmLabel.pdf
- Briwax Original safety data sheet, UK (revised 17/08/2023): https://www.rustins.ltd/images/files/1751-SDS-BriwaxOriginalWax_SDS.pdf
- Fine Woodworking, Which Waxes Work Best? (read in full 12/10): https://www.finewoodworking.com/project-guides/finishing/which-waxes-work-best
- Rockler, Briwax Original Formula (US): https://www.rockler.com/briwax-original-formula

## 1. Verification: Fiddes Supreme Wax Polish

| Criterion | Value in `products.json` | Result |
|---|---|---|
| Cost | $17.50 per 400 ml; $98.50 per 5 L; about $0.25 / $0.11 per sq ft per coat | **Matches.** The page shows "$17.50 – $98.50" for the two sizes (400 ml, 5 lt); per-size prices load by script, but the range endpoints match. Math checks: $17.50 ÷ 0.4 L ÷ 172 sq ft = $0.25; $98.50 ÷ 5 L ÷ 172 = $0.11. **Set `verified: true`, checked 2026-12-12.** |
| Sanding grit | 120, then 180–220 | Matches ("120 grit… through to… 180–220 grit"). |
| Application options | Cloth, brush or sponge; remove excess right away | Matches. |
| Drying time | 3 minutes, then buff | Matches ("3 minutes at room temperature"). |
| Curing time | N/A | Holds: buffed after about 3 minutes; the page gives no cure stage. |
| Coats | 1 coat; more deepen color and sheen | Matches. |
| Abrasion between coats | N/A | Holds: the page has no sanding step between coats. |
| Coverage | 172 sq ft per litre | Matches. |
| Sheen levels | No fixed levels; buff to the sheen you want | Matches ("once buffed to the desired sheen level"). |
| Tint options | Clear plus 7 shades | Matches (Light, Stripped Pine, Rugger Brown, Forest Brown, Cherry Brown, Antique Brown, Jacobean, Clear). |
| Odor | "Virtually odour free" (Fiddes' claim); toluene-free, low aromatic; plus Fine Woodworking's "fairly strong mineral spirits smell" | Fiddes's claim is quoted correctly. **Add the safety data sheet:** odour "Characteristic"; solvent is mostly hydrotreated light naphtha (60–100%) with 10–30% aliphatic hydrocarbons and only 5–10% C9 aromatics, which supports "low aromatic". Highly flammable (flash point 14 °C). The sheet is from 2017 and hosted by a retailer, so `verified: false` until a current Fiddes sheet is found. |
| Sanding scratches | N/A | Holds. |
| Ease of application | Fine Woodworking: easy to buff out as long as the coat was thin | **Quote matches** the article ("It was easy to buff out as long as the coating was thin"). |
| Aesthetics | Fine Woodworking: no substantial difference in final appearance | **Quote matches** ("There wasn't a substantial difference in the final appearance of the test boards"). |
| Durability | No independent test found | Holds. |

Not checked: the "Product Data Sheet – DOWNLOAD" link on the Fiddes page has no address in the page itself (it loads by script).

## 2. Verification: Briwax Wax Polish (Rustins, UK)

| Criterion | Value in `products.json` | Result |
|---|---|---|
| Cost | Not published ("US price not sourced yet") | **Still no US price for this product.** It's Rustins' UK product; in the US, Briwax is sold by a different company (see section 4). |
| Sanding grit | No grit given; surface must be smooth, clean and dry | Matches the September 2025 data sheet. |
| Application options | Lint-free cloth (page also mentions 0000 steel wool); not for dining tables, worktops, or anywhere it will touch water | Matches: the data sheet says "Not recommended for use on dining tables and kitchen worktops"; the product page and label mention 0000 steel wool and "not recommended for use in areas where it will come into contact with water". |
| Drying time | 10 minutes before buffing; re-apply after 15–20 minutes | Matches the September 2025 data sheet. (The February 2023 sheet said "after a few minutes"; the 2025 one wins.) |
| Curing time | N/A | Holds. |
| Coats | 2 usually enough | Matches the 2025 sheet. (The 2023 sheet said "One coat is usually sufficient"; the 2025 one wins.) |
| Abrasion between coats | N/A | Holds. |
| Coverage | N/A (Rustins' sheet says N/A) | Matches. |
| Sheen levels | Satin | Matches ("long-lasting satin sheen"). |
| Tint options | 16 shades on the page; data sheet says Clear and Black | **Both confirmed.** The page lists exactly the 16 names in `products.json`; the 2025 data sheet says "Available in Clear and Black". The conflict is Rustins', so no winner stays right. |
| **Odor** (was empty) | — | **New value: "Paraffinic" odour (safety data sheet, Feb 2025). No toluene.** Solvents: C9 aromatic hydrocarbons 45–50% and C9–C11 aliphatic hydrocarbons 20–25%. Hazards include "Harmful if inhaled" and "May cause drowsiness or dizziness"; the label says to use it "only outdoors or in a well-ventilated area". `verified: true` (maker's own sheet, read in full). |
| Sanding scratches | N/A | Holds. |
| Ease of application | Fine Woodworking: Briwax Original hard to apply evenly | **Quote matches**, but see section 4: Fine Woodworking tested the toluene formula, not this one. |
| Aesthetics | Fine Woodworking: no substantial difference | Quote matches (same caveat). |
| Durability | No independent test found | Holds. |

## 3. Toluene question: answered

- **UK Briwax Original** contained **70–80% toluene** (Rustins' sheet, revised Aug 2023).
- **The current UK Briwax Wax Polish has no toluene** (Feb 2025 sheet). The 400 g label's file is named "Briwax Original 400gm WAX POLISH", so it is the reformulated Original.
- **US Briwax Original**, sold by Briwax International, Inc. (briwax.com), **still carries a California Prop 65 warning for toluene** (briwax.com and Amazon listings, seen in search; briwax.com can't be opened from this session).
- So the odor win does **not** go to Fiddes for the UK product the site compares: no source compares the two smells, and both are mostly petroleum solvent. Fiddes has far fewer aromatics (5–10% vs 45–50%), but the "Characteristic" vs "Paraffinic" sheet wording doesn't settle which smells stronger.

## 4. Bigger issue: which Briwax should a US site compare?

The site is for US buyers (Fiddes USA). The compared product, Rustins' **Briwax Wax Polish**, is a UK product with no US price. What US buyers actually find is **Briwax Original** from Briwax International, Inc.:
- **Rockler: $39.99 for 16 oz** (Clear, Light Brown, Dark Brown), checked 12/12, opened directly. Rockler calls it "a solvent-based blend of beeswax and carnauba wax".
- Amazon: about $29.00 for 16 oz (search snapshot); briwax.com lists $25.95–$204.95 across 8 oz, 16 oz and 3.5 L (search snapshot); Walmart lists Briwax Toluene Free 16 oz at $28.40 (search snapshot).
- It's the product Fine Woodworking tested, so its findings would apply directly.

**US Briwax Original: what's now confirmed (12/12, after `briwax.com` and `go.rockler.com` were added to the environment)**
- **Safety data sheet** (Briwax International, Inc., Helena MT; version 2.00, 20/01/2017; Rockler's copy, opened in full): https://go.rockler.com/msds/grp11468-briwax-original.PDF
  - **Toluene 60–90%**; odor **"Moderate Aromatic"**; flash point 7 °C; toluene "may cause birth defect"; use: "Furniture polish".
- **Rockler listing** (opened in full): $39.99 for 16 oz (Clear, Light Brown, Dark Brown). "Briwax uses a much hotter solvent, toluene, that allows it to emulsify more durable waxes like carnauba… The use of a hotter solvent results in the wax setting much more quickly."
- **briwax.com could not be read.** Its firewall answers curl with "406 Not Acceptable" (Mod Security), and the page-reading tool can't reach it. Getting past it would mean disguising the request as a browser, which this session doesn't do. **Someone should open https://briwax.com/product/briwax-original-16oz/ in a browser** for the US directions, colors and sizes.
- **Closest official directions** for the toluene formula: Rustins' **UK Briwax Original** data sheet (June 2019; 70–80% toluene, same formula family): https://www.rustins.ltd/images/files/1751-PDS-Briwax%20Original%20Wax%20Polish_PDS%202019.pdf
  - "One coat is usually sufficient but a second coat may be applied to obtain a higher sheen."
  - Drying time "Quick drying"; "Re-apply if required after a few minutes"; buff "once dry" (no minutes given).
  - Lint-free cloth or 0000 steel wool; coverage N/A; "not designed for use in areas where it will come into contact with water or heat".

**If the team switches to US Briwax Original (corrected 12/12):**

| Criterion | Now (UK Briwax Wax Polish) | After a switch | Why |
|---|---|---|---|
| Drying time | Fiddes (3 min vs 10 min) | **Likely no winner** | Briwax Original gives no minutes, only "quick drying" (UK 2019 sheet). Fine Woodworking says both dry fast. Could still go to Fiddes if briwax.com gives a figure over 3 minutes. |
| Number of coats | Fiddes (1 vs 2) | **Tie** | Both say one coat is usually enough. |
| Ease of application | Fiddes (low confidence) | **Fiddes (medium)** | Fine Woodworking tested exactly this formula: Briwax "hard to apply evenly", Fiddes "easy to buff out" when thin. |
| Odor | No winner | **Fiddes (medium–high)** | Briwax Original: 60–90% toluene, "Moderate Aromatic" (US sheet), and Fine Woodworking's "strongest smelling wax". Fiddes: "fairly strong mineral spirits smell" (FWW), 5–10% aromatics. |
| Cost | No winner | **Likely no winner** | Briwax $39.99 per 16 oz is sold by weight with no coverage figure, so it can't be put per sq ft against Fiddes ($0.25 per sq ft). |
| Others | — | Unchanged or unknown | Tint options need the US color list (briwax.com). |

**Projected result after a switch: Fiddes 2 (ease, odor), Briwax 0 → still Fiddes.** *Correction:* an earlier version of this file said "Fiddes 4" (keeping drying time and coats); that was before the Briwax Original instructions were read, and it was wrong.

## 5. Changes for `products.json` (Gavin, after Gabriel approves)

1. Fiddes Supreme cost: `verified: true`, checked 2026-12-12.
2. Fiddes Supreme odor: add the safety data sheet facts (odour "Characteristic"; 60–100% naphtha; 5–10% aromatics) with its source, `verified: false` (2017 sheet via a retailer).
3. Briwax Wax Polish odor: new value "Paraffinic odour; no toluene; about 45–50% aromatic and 20–25% aliphatic petroleum solvents; harmful if inhaled", source the Feb 2025 safety data sheet, `verified: true`.
4. Briwax Wax Polish ease of application and aesthetics: add a note that Fine Woodworking tested Briwax Original (toluene formula), not the current Wax Polish.
5. Mark every other Wax Polish value above as checked 2026-12-12 (all matched).

**Result unchanged: Fiddes 3 (drying time, coats, ease of application), Briwax 0 → Fiddes.** Odor stays no winner for the UK product.

## Questions for Gabriel

1. **Which Briwax should the site compare?** Keep Rustins' UK "Briwax Wax Polish" (no US price, no toluene), or switch to the **US Briwax Original** that US buyers can buy (Rockler $39.99/16 oz, toluene)? **Recommendation: switch**, since it's what US customers see and what Fine Woodworking tested. Fiddes would still win Wax Polish, 2–0 instead of 3–0 (see the corrected table above). That's Gavin's file and a product choice for Tom's matchup ("Fiddes Supreme vs Briwax"), so decide with Gavin.
2. ~~Add `briwax.com` and `go.rockler.com` to the environment?~~ Done 12/12 (Gabriel approved). The US safety data sheet is read; briwax.com itself still blocks automated requests, so **please open https://briwax.com/product/briwax-original-16oz/ in a browser** and send the directions, colors and sizes if you switch.
3. If you keep the UK product: odor is a judgment call (Fiddes has far fewer aromatic solvents, but no source compares the smells). Leave it as no winner (my recommendation), or give it to Fiddes under §6?
4. Fiddes says Supreme is "virtually odour free", but its own safety data sheet says "Characteristic" and Fine Woodworking found "a fairly strong mineral spirits smell". The site already shows both; worth mentioning to Tom?

---

## 6. DECIDED 12/13 (Gabriel): switch to US Briwax Original — APPLIED to products.json 12/13 (Gabriel's session, at Gabriel's request, standing in for Gavin)

Gabriel decided the Wax Polish comparison uses **US Briwax Original** (Briwax International, Inc.), the product US buyers can buy, instead of Rustins' UK Briwax Wax Polish. **Gavin's Claude Code: replace `briwax-wax-polish` in `products.json` with the entry below** (suggested id `briwax-original-us`), and use these verdicts.

Sources used below:
- **US safety data sheet** (Briwax International, Inc., version 2.00, 20/01/2017, via Rockler): https://go.rockler.com/msds/grp11468-briwax-original.PDF
- **Rockler listing** (opened 12/12): https://www.rockler.com/briwax-original-formula
- **Official directions for the toluene formula:** Rustins' UK Briwax Original data sheet (June 2019): https://www.rustins.ltd/images/files/1751-PDS-Briwax%20Original%20Wax%20Polish_PDS%202019.pdf. This is the closest official source, but it's the UK version of the same formula, so values from it are `verified: false` with a note, until someone reads the US directions on briwax.com in a browser.
- **Fine Woodworking wax test** (tested Briwax Original): https://www.finewoodworking.com/project-guides/finishing/which-waxes-work-best

### Product entry

- **brand:** Briwax · **name:** Briwax Original (US) · **productUrl:** https://briwax.com/product/briwax-original-16oz/ (the maker's US page; it blocks automated reading, so open it in a browser to confirm)

| Criterion | Value | Source | verified |
|---|---|---|---|
| Cost | $39.99 per 16 oz tin, checked 2026-12-12. No cost per sq ft: Briwax publishes no coverage figure. | Rockler | true |
| Sanding grit | No grit given: "The surface must be clean and dry." | UK 2019 data sheet | false (note: UK version of the formula) |
| Application options | Soft lint-free cloth or 0000 steel wool, working with the grain; buff with a lint-free cotton cloth once dry. Not designed for areas in contact with water or heat. | UK 2019 data sheet | false (same note) |
| Drying time | "Quick drying"; buff once dry; re-apply if required "after a few minutes". No time in minutes is given. | UK 2019 data sheet | false (same note) |
| Curing time | N/A for this product type | — | — |
| Number of coats | "One coat is usually sufficient but a second coat may be applied to obtain a higher sheen." | UK 2019 data sheet | false (same note) |
| Abrasion between coats | N/A for this product type | — | — |
| Coverage | "N/A" (not given by the maker) | UK 2019 data sheet | false (same note) |
| Sheen levels | High luster: "a higher luster finish faster" (Rockler); "one of the highest shines" (Fine Woodworking) | Rockler; Fine Woodworking | true |
| Tint options | At least Clear, Light Brown and Dark Brown (the full US color list is on briwax.com, not yet read) | Rockler | false |
| Odor | "Moderate Aromatic"; 60–90% toluene. Fine Woodworking: "The strongest smelling wax, probably from its toluene solvent." | US safety data sheet; Fine Woodworking | true |
| Sanding scratches | N/A for this product type | — | — |
| Ease of application | Fine Woodworking: "hard to apply evenly, which meant that buffing out took more effort" | Fine Woodworking | true (read in full) |
| Aesthetics | Fine Woodworking: no substantial difference in the final appearance of the test boards | Fine Woodworking | true |
| Durability | No independent test found | — | — |

### Verdicts (Fiddes Supreme vs US Briwax Original)

| Criterion | Winner | Explanation to show |
|---|---|---|
| Cost | No winner | Fiddes is $17.50 per 400 ml (about $0.25 per sq ft per coat). Briwax is $39.99 per 16 oz tin but publishes no coverage, so the two can't be compared per square foot. |
| Sanding grit | No winner | Fiddes gives grit steps; Briwax only says the surface must be clean and dry. |
| Application options | No winner | Both go on with a cloth (Fiddes also brush or sponge; Briwax also 0000 steel wool) and are buffed off. |
| Drying time | **No winner** | Fiddes buffs after about 3 minutes; Briwax says only "quick drying" and gives no time. Fine Woodworking found both dry fast. |
| Curing time | N/A | Wax polishes are buffed within minutes; no cure stage. |
| Number of coats | **Tie** | Both say one coat is usually enough, with more for a deeper sheen. |
| Abrasion between coats | N/A | Neither is sanded between coats. |
| Coverage | No winner | Fiddes claims 172 sq ft per litre; Briwax gives none. |
| Sheen levels | No winner | Briwax gives a high luster; Fiddes is buffed to the sheen you want. Neither is better. |
| Tint options | No winner | Fiddes has Clear plus 7 shades; Briwax's full US list wasn't available to check. |
| Odor | **Fiddes** | Briwax Original is 60–90% toluene, and Fine Woodworking called it "the strongest smelling wax". Fiddes is toluene-free with 5–10% aromatics; Fine Woodworking found "a fairly strong mineral spirits smell". |
| Sanding scratches | N/A | Not a property of a wax polish. |
| Ease of application | **Fiddes** | Fine Woodworking tested this formula: Briwax was "hard to apply evenly", while Fiddes was "easy to buff out as long as the coating was thin". |
| Aesthetics | Tie | Fine Woodworking: no substantial difference in final appearance. |
| Durability | No winner | No comparative test. |

**Result: Fiddes 2 (odor, ease of application), Briwax 0 → Best Overall: Fiddes Supreme Wax Polish.**

Suggested "why it wins" text: "Fiddes Supreme wins the two criteria where the products clearly differ: it's much milder-smelling than Briwax Original, which is mostly toluene, and Fine Woodworking found it easier to apply evenly. On drying time, coats and looks, the two are close or can't be compared."

**Still to do before 12/14:** open https://briwax.com/product/briwax-original-16oz/ in a browser and record the US directions (buff time, coats), the full color list and the sizes. If the US directions give a buff time over 3 minutes, drying time goes to Fiddes (Fiddes 3–0).

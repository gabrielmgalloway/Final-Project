# Finish types for the Which Finish page — PROPOSAL

**Status:** **approved by Gabriel (12/6)** with the answers below. **Waiting for Gavin's approval** (CLAUDE.md §6, step 2). **Now in `data/finishes.json` (12/6)**, filled without waiting for Gavin; adjust later if needed.
**Researched:** 2026-12-06 by Claude Code (Gabriel's session).
**Scope:** every finish type a buyer might consider for the Which Finish picker (CLAUDE.md §4.2), including types Fiddes doesn't sell. Fiddes product lines and competitor brands are Gavin's half of the research and are not covered here.

This is the **list** to approve, not the final page text. After approval, each finish type gets the full fields (what it is, best for, pros/cons, durability and maintenance, price range), each with a source. **No prices yet:** price ranges will be looked up with sources after approval.

---

## Proposed finish types

| id | Name | Compared on the site? | What it is (draft, one sentence) | Picker options |
|---|---|---|---|---|
| `hard-wax-oil` | Hard Wax Oil | **Yes** | A blend of natural oils and waxes that soaks into the wood and hardens, giving a natural look that can be touched up in spots. | Tabletops/countertops, Floors, Furniture, Cabinets |
| `wax-polish` | Wax Polish | **Yes** | A paste wax rubbed onto wood (often over another finish) for a soft sheen and light protection. | Furniture |
| `polyurethane` | Polyurethane (oil-based and water-based) | No (Which Finish and Why Hard Wax Oil pages only) | A plastic-like varnish that forms a hard film on top of the wood. | Tabletops/countertops, Floors, Furniture, Cabinets |
| `penetrating-oil` | Penetrating Oil (tung, linseed, Danish oil) | No* | Oils, sometimes mixed with varnish, that soak into the wood for a natural look but give only modest protection. | Furniture, Tabletops/countertops |
| `cutting-board-oil` | Cutting Board Oil and Board Butter | No* | Food-grade mineral oil, often blended with beeswax, wiped onto boards and utensils and reapplied regularly. | Cutting boards/food-contact |
| `exterior-oil` | Exterior Wood Oil | No* | A penetrating oil made for outdoor wood, usually with UV and weather protection, refreshed every few years. | Outdoor wood |
| `spar-varnish` | Spar (Marine) Varnish | No | A flexible outdoor varnish that forms a protective film and moves with the wood as the weather changes. | Outdoor wood |
| `lacquer` | Lacquer | No | A fast-drying sprayed film finish, common on factory furniture and cabinets, that's easy to repair but more brittle than polyurethane. | Furniture, Cabinets |
| `shellac` | Shellac | No | A traditional film finish made from a natural resin dissolved in alcohol; beautiful but easily damaged by water, heat and alcohol. | Furniture |

\* **Could become "Yes"** if Gavin's research finds Fiddes sells this type (for example an exterior oil or a finishing oil). Then it would get a comparison page and keep this id.

### Left out on purpose (tell me if you want them in)
- **Conversion varnish:** the toughest cabinet finish, but it needs a spray booth, special equipment and a respirator, so it isn't a DIY option for this audience.
- **Epoxy (bar-top coatings):** a niche option for countertops and bar tops; a different kind of product from everything else here.

---

## What the page would recommend for each picker option

CLAUDE.md says hard wax oil is the recommendation **wherever it fits** and polyurethane is never the recommendation.

| Picker option | Recommended | Also shown |
|---|---|---|
| Tabletops/countertops | Hard wax oil | Polyurethane, penetrating oil |
| Floors | Hard wax oil | Polyurethane |
| Furniture | Hard wax oil | Wax polish, penetrating oil, lacquer, shellac, polyurethane |
| Cabinets | Hard wax oil | Lacquer, polyurethane |
| Outdoor wood | Exterior oil (Gabriel, 12/6) | Spar varnish |
| Cutting boards/food-contact | Cutting board oil for cutting surfaces (Gabriel, 12/6) | Hard wax oil for food-contact surfaces like countertops |

---

## Questions for Gabriel and Gavin

**Gabriel's answers (12/6): go with the proposals "for now".** That means:
1. **Outdoor wood:** recommend **exterior oil**. Revisit if Gavin finds a Fiddes exterior product.
2. **Cutting boards:** recommend **cutting board oil** for boards you cut on; list hard wax oil as fine for food-contact surfaces like countertops once cured, until a Fiddes data sheet says more.
3. **Lacquer and shellac:** keep them.
4. **Conversion varnish and epoxy:** leave them out.

Gavin: if you disagree with any of these, tell Gabriel.

The original questions:

1. **Outdoor wood:** hard wax oil doesn't fit here. Fiddes Hard Wax Oil is sold as an *interior* finish (retailer listings below). Should the page recommend **exterior oil** (closest to hard wax oil in look and upkeep), or not mark any one finish as recommended for outdoor? If Gavin finds a Fiddes exterior product, that changes the answer.
2. **Cutting boards:** Rubio Monocoat says *not* to use its hard wax oil on cutting surfaces. Retailers say Fiddes Hard Wax Oil is food safe once dry, but that claim isn't from a Fiddes data sheet yet. Proposal: recommend **cutting board oil** for boards you cut on, and list hard wax oil as fine for food-contact surfaces like countertops and tabletops once cured, pending a Fiddes data sheet.
3. **Lacquer and shellac:** keep them? They're mostly furniture-maker finishes, but buyers do run into them on existing furniture.
4. **Left-out types:** agree to leave out conversion varnish and epoxy?

---

## Honest notes for writing the entries later

These came up in the sources and need to be reflected fairly (CLAUDE.md §6 honesty rules):
- **Floors:** sources agree hard wax oil is much easier to **spot-repair** than polyurethane. On overall durability they disagree, and the sources claiming hard wax oil is as durable are mostly hard wax oil sellers. Polyurethane is described as more **stain resistant** and available in more sheens. Hard wax oil floors need recoating in busy areas every few years and special cleaning soaps.
- **Oils in general** are softer and less protective than film finishes; Danish oil (an oil/varnish blend) protects a bit more than pure tung or linseed.
- **"Tung oil finish" and Danish oil are not food safe** for cutting boards (they contain chemical driers); pure tung oil is different.
- **Wax** on its own wears quickly and is usually used over another finish.
- **Shellac** is damaged by water and alcohol.
- **Outdoor:** every outdoor finish needs touching up every 2–3 years; spar varnish can chip and flake and then needs sanding.

---

## Sources

**General comparisons of finish types**
- Home Depot, Types of Wood Finishes: https://www.homedepot.com/c/ab/types-of-wood-finishes/9ba683603be9fa5395fab90c31963a4
- Fine Woodworking, Selecting a Finish: https://finewoodworking.com/2004/11/01/selecting-a-finish
- Popular Woodworking, How to choose a finish: https://popularwoodworking.com/finishing/how-to-choose-a-finish
- Woodsmith, A guide to choosing the best finish: https://www.woodsmith.com/article/a-guide-to-choosing-the-best-finish/
- Hardwood Info, Comparison of Finish Products: https://www.hardwoodinfo.com/specifying-professionals/professional-specifying/finishing/comparison-finish-products/

**Hard wax oil (including Fiddes) and food contact**
- Wood Finishes Direct, Fiddes Hard Wax Oil (retailer): https://www.wood-finishes-direct.com/product/hard-wax-oil
- Wood Finishes Direct, Product Spotlight – Fiddes Hard Wax Oil: https://www.wood-finishes-direct.com/blog/product-spotlight-fiddes-hard-wax-oil/
- Craftsman Hardware, Fiddes Interior Hardwax Oil (retailer): https://craftsmanhardware.com.au/all-products/fiddes-interior-hardwax-oil-dark-oak-interior-timber-protection
- Rubio Monocoat USA, Is Oil Plus 2C safe to use on cutting boards?: https://help.rubiomonocoatusa.com/en-US/is-oil-plus-2c-safe-to-use-on-cutting-boards-806310
- Osmo Chopping Board Oil product sheet (via Ardec): https://ardec.ca/en/p/1181/chopping-board-oil-3099

**Floors**
- Bob Vila, Guide to Hardwood Floor Finishes: https://www.bobvila.com/articles/best-hardwood-floor-finish/
- Rubio Monocoat USA, Hardwax oil vs polyurethane (manufacturer, not neutral): https://rubiomonocoatusa.com/blogs/blog/hardwax-oil-vs-polyurethane
- BuildDirect, Oil vs urethane wood floor finish: https://www.builddirect.com/blogs/expert-advice-on-flooring/oil-vs-urethane-wood-floor-finish-which-one-is-right-for-you
- ArchiPro, Oil, hardwax oil or polyurethane?: https://archipro.co.nz/article/oil-hardwax-oil-or-polyurethane-vidaspace

**Penetrating oils**
- Popular Woodworking, Comparing linseed oil and tung oil: https://popularwoodworking.com/finishing/comparing-linseed-oil-and-tung-oil
- Rockler, Understanding oil and wax finishes: https://www.rockler.com/learn/understanding-oil-and-wax-finishes
- Lowe's, Tung oil vs linseed oil: https://lowes.com/n/buying-guide/tung-oil-vs-linseed-oil

**Cutting boards / food-safe finishes**
- Fine Woodworking, Wood finishes that are food safe: https://www.finewoodworking.com/project-guides/woodworking-basics/food-safe-finishes
- Kreg, How to choose a food-safe finish: https://learn.kregtool.com/learn/choose-food-safe-finish/
- Popular Woodworking, Butcher block finishes: https://popularwoodworking.com/finishing/butcher-block-finishes

**Outdoor**
- Fine Woodworking, Torture Test for Outdoor Finishes: https://www.finewoodworking.com/2009/05/01/torture-test-for-outdoor-finishes
- Rockler, Finishing outdoor furniture: https://rockler.com/learn/finishing-outdoor-furniture
- Woodcraft, Clear Outdoor Finishes: https://www.woodcraft.com/blogs/sanding-finishing/clear-outdoor-finishes
- Fine Homebuilding, Choosing the right deck finish: https://www.finehomebuilding.com/project-guides/decks/choosing-the-right-deck-finish

**Cabinets**
- Fine Woodworking, How I choose the finish for a job: https://finewoodworking.com/2021/08/23/how-i-choose-the-finish-for-a-job
- Fine Woodworking, Foolproof Finish for the Kitchen: https://www.finewoodworking.com/project-guides/finishing/foolproof-finish-for-the-kitchen

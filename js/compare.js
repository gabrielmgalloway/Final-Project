/* ==========================================================================
   Full comparison page (CLAUDE.md section 4.3).
   Text comes from data/comparison-pages.json ("compare"); criteria from
   data/criteria.json; brands, specs and verdicts from data/products.json;
   finish types from data/finishes.json. Nothing about a product is typed
   in this file: add a product or a verdict to products.json and it shows up.

   ?finish=<id> in the URL picks the finish type (e.g. ?finish=hard-wax-oil).
   Changing the dropdown redraws the page without reloading it.
   ========================================================================== */
(function () {
  "use strict";
  var GF = window.GF;
  var el = GF.el;

  Promise.all([GF.ready, GF.load("products"), GF.load("criteria"), GF.load("comparison-pages")]).then(function (r) {
    var site = r[0].site;
    var labels = site.labels || {};
    var compared = (r[0].finishes.finishes || []).filter(function (f) { return f.compared; });
    var catalog = r[1];
    var criteria = r[2].criteria || [];
    var text = r[3].compare || {};
    var main = document.getElementById("main");

    if (!compared.length) return;

    /* ---------- Small helpers ---------- */

    function displayName(product) { return product.brand + " " + product.name; }

    function section(id, heading, children) {
      return el("section", { className: "compare-section", "aria-labelledby": id }, [
        el("h2", { id: id, text: heading })
      ].concat(children));
    }

    // A spec value with its status label. A spec can carry a "note" instead of
    // a value when we just haven't found the number yet (not the same as
    // "Not published", which means the maker doesn't give it). A spec with
    // "na": true is shown as "N/A for this product type". A spec can also carry
    // a "caveat" ({ text, source }): an independent finding shown under the value.
    function sourceLinks(spec) {
      var urls = [].concat(spec.sources || [], spec.source || []);
      return urls.map(function (url, i) {
        return GF.link(url, urls.length > 1 ? GF.fill(labels.sourceNumbered, { n: i + 1 }) : labels.source, { className: "spec-value__source" });
      });
    }

    function specView(spec, hideSource) {
      spec = spec || {};
      var main;
      if (spec.na) {
        main = el("span", { className: "spec-value" }, [el("span", { className: "status-label", text: labels.notApplicable })].concat(hideSource ? [] : sourceLinks(spec)));
      } else if ((spec.value === null || spec.value === undefined || spec.value === "") && spec.note) {
        main = el("span", { className: "status-label", text: spec.note });
      } else {
        var shown = hideSource ? Object.assign({}, spec, { source: null, sources: null }) : spec;
        main = GF.specValue({ spec: shown, labels: labels });
      }
      if (hideSource || !spec.caveat || !spec.caveat.text) return main;
      return el("span", { className: "spec-view" }, [
        main,
        el("span", { className: "spec-caveat" }, [spec.caveat.text + " ", spec.caveat.source ? GF.link(spec.caveat.source, labels.source, { className: "spec-value__source" }) : null])
      ]);
    }

    function verdictBadge(winner, byId) {
      if (winner === "tie" || winner === "n/a") return GF.winnerBadge({ winner: winner, labels: labels });
      if (!winner) return el("span", { className: "badge badge--na", text: text.noVerdict });
      return GF.winnerBadge({ winner: byId[winner] ? displayName(byId[winner]) : winner, labels: labels });
    }

    /* ---------- Finish type dropdown ---------- */

    var content = el("div", { id: "compare-content" });
    var select = el("select", { id: "finish-select" }, compared.map(function (f) {
      return el("option", { value: f.id, text: f.name });
    }));
    var picker = el("div", { className: "compare-picker" }, [
      el("label", { for: "finish-select", text: text.pickerLabel }),
      select,
      text.pickerHelp ? el("p", { className: "compare-picker__help" }, [
        text.pickerHelp + " ",
        el("a", { href: text.pickerHelpHref, text: text.pickerHelpLink })
      ]) : null
    ].filter(Boolean));

    select.addEventListener("change", function () {
      var url = new URL(location.href);
      url.searchParams.set("finish", select.value);
      history.replaceState(null, "", url);
      render(select.value);
    });

    /* ---------- Sections ---------- */

    function overview(category, best, byId) {
      var parts = [];
      if ((category.commonUses || []).length) {
        parts.push(el("h3", { text: text.usesLabel }));
        parts.push(el("ul", { className: "compare-uses" }, category.commonUses.map(function (u) { return el("li", { text: u }); })));
      }
      if (best) {
        parts.push(el("div", { className: "compare-best" }, [
          el("p", { className: "compare-best__label", text: text.bestOverallLabel }),
          el("p", { className: "compare-best__name", text: best.product ? displayName(best.product) : text.tieName }),
          el("p", { text: best.reason }),
          best.product ? GF.link(best.product.productUrl, GF.fill(text.productLink, { brand: best.product.brand }), { className: "btn" }) : null
        ]));
      }
      return section("overview-heading", text.overviewHeading, parts);
    }

    function quickTable(prods) {
      var rows = (text.tableCriteria || []).map(function (id) {
        return criteria.filter(function (c) { return c.id === id; })[0];
      }).filter(Boolean);

      var head = el("tr", null, [el("th", { scope: "col", text: text.tableSpecHeader })].concat(
        prods.map(function (p) { return el("th", { scope: "col", text: displayName(p) }); })
      ));
      var body = rows.map(function (c) {
        return el("tr", null, [el("th", { scope: "row", text: c.name })].concat(
          prods.map(function (p) { return el("td", null, [specView(p.specs && p.specs[c.id], true)]); })
        ));
      });
      var table = el("table", { className: "compare-table" }, [
        el("caption", { text: text.tableCaption }),
        el("thead", null, [head]),
        el("tbody", null, body)
      ]);
      var wrap = el("div", { className: "compare-table-wrap", tabindex: "0", role: "region", "aria-label": text.tableCaption }, [table]);
      // On narrow screens the table scrolls sideways; say so, or people only see the first brand.
      var hint = text.tableScrollHint ? el("p", { className: "compare-table-hint", text: GF.fill(text.tableScrollHint, { n: prods.length }) }) : null;
      if (hint) {
        hint.hidden = true;
        var checkHint = function () { hint.hidden = wrap.scrollWidth <= wrap.clientWidth + 1; };
        window.addEventListener("resize", checkHint);
        requestAnimationFrame(checkHint);
      }
      return section("table-heading", text.tableHeading, [hint, wrap].filter(Boolean));
    }

    function criterionDropdowns(category, prods, byId) {
      var verdicts = category.verdicts || {};
      var items = criteria.map(function (c) {
        var verdict = verdicts[c.id] || { winner: null, explanation: "" };
        return GF.accordion({
          className: "criterion",
          headingLevel: 3,
          title: el("span", { className: "criterion__title" }, [
            el("span", { text: c.name }),
            verdictBadge(verdict.winner, byId)
          ]),
          content: [
            el("p", { className: "criterion__what", text: c.explanation }),
            verdict.explanation ? el("p", { className: "criterion__why", text: verdict.explanation }) : null,
            el("h4", { className: "visually-hidden", text: text.valuesHeading }),
            el("dl", { className: "criterion__values" }, prods.reduce(function (list, p) {
              return list.concat([
                el("dt", { text: displayName(p) }),
                el("dd", null, [specView(p.specs && p.specs[c.id], false)])
              ]);
            }, []))
          ]
        });
      });
      return section("criteria-heading", text.criteriaHeading, [el("p", { className: "muted", text: text.criteriaIntro })].concat(items));
    }

    function bestOverallDropdown(best, byId) {
      var runners = (best.runnersUp || []).map(function (ru) {
        var p = byId[ru.productId];
        if (!p) return null;
        return el("li", null, [ru.label + ": ", GF.link(p.productUrl, displayName(p))]);
      }).filter(Boolean);
      return GF.accordion({
        className: "compare-best-overall",
        headingLevel: 2,
        title: text.bestOverallHeading,
        content: [
          el("p", { className: "compare-best-overall__name", text: best.product ? displayName(best.product) : text.tieName }),
          el("p", { text: best.summary || best.reason }),
          runners.length ? el("h3", { text: text.runnersUpHeading }) : null,
          runners.length ? el("ul", { className: "compare-runners" }, runners) : null
        ]
      });
    }

    function productLinks(prods) {
      return section("products-heading", text.productsHeading, [
        el("ul", { className: "compare-products" }, prods.map(function (p) {
          return el("li", { className: "compare-product" }, [
            GF.placeholderCard({ brand: p.brand, name: p.name, labels: labels }),
            el("h3", { text: displayName(p) }),
            GF.link(p.productUrl, GF.fill(text.productLink, { brand: p.brand }), { className: "btn" })
          ]);
        }))
      ]);
    }

    function reviews(prods) {
      var withReviews = prods.filter(function (p) { return p.reviewSummary; });
      if (!withReviews.length) return null;
      return section("reviews-heading", text.reviewsHeading, withReviews.map(function (p) {
        var rs = p.reviewSummary;
        function list(items) { return el("ul", null, (items || []).map(function (t) { return el("li", { text: t }); })); }
        return el("div", { className: "compare-review" }, [
          el("h3", { text: displayName(p) }),
          el("div", { className: "compare-review__cols" }, [
            el("div", null, [el("h4", { text: text.reviewsPros }), list(rs.pros)]),
            el("div", null, [el("h4", { text: text.reviewsCons }), list(rs.cons)])
          ]),
          (rs.sources || []).length
            ? el("p", { className: "muted" }, [text.reviewsSources + ": "].concat(rs.sources.map(function (url, i) {
                return [i ? " · " : "", GF.link(url, GF.fill(labels.sourceNumbered, { n: i + 1 }))];
              }).reduce(function (a, b) { return a.concat(b); }, [])))
            : null
        ]);
      }));
    }

    /* ---------- Draw one finish type ---------- */

    function render(finishId) {
      var finish = compared.filter(function (f) { return f.id === finishId; })[0] || compared[0];
      var category = (catalog.categories || []).filter(function (c) { return c.id === finish.id; })[0];
      content.textContent = "";
      select.value = finish.id;
      document.title = GF.fill(text.titleTemplate, { finish: finish.name });

      // Keep the sidebar's "current page" marker in step with the dropdown.
      document.querySelectorAll(".finish-list a").forEach(function (a) {
        var isCurrent = a.getAttribute("href") === "compare.html?finish=" + encodeURIComponent(finish.id);
        if (isCurrent) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
      });

      content.appendChild(el("h1", { text: finish.name }));

      if (!category) {
        content.appendChild(el("p", { className: "compare-empty", text: GF.fill(text.noData, { finish: finish.name }) }));
        return;
      }

      var byId = {};
      var prods = (category.products || []).map(function (id) {
        var p = catalog.products && catalog.products[id];
        if (!p) return null;
        byId[id] = p;
        return p;
      }).filter(Boolean);

      var bestData = category.bestOverall;
      // A tie (bestOverall.tie, no productId) is shown as "no single winner" with its reason.
      var best = bestData && byId[bestData.productId]
        ? { product: byId[bestData.productId], reason: bestData.reason, summary: bestData.summary, runnersUp: bestData.runnersUp }
        : (bestData && bestData.tie
          ? { product: null, reason: bestData.reason, summary: bestData.summary, runnersUp: bestData.runnersUp }
          : null);

      if (category.intro) content.appendChild(el("p", { className: "compare-intro", text: category.intro }));
      content.appendChild(overview(category, best, byId));
      content.appendChild(quickTable(prods));
      content.appendChild(criterionDropdowns(category, prods, byId));
      if (best) content.appendChild(el("div", { className: "compare-section" }, [bestOverallDropdown(best, byId)]));
      content.appendChild(productLinks(prods));
      if (category.showHwoBox) content.appendChild(el("div", { className: "compare-section" }, [GF.hwoBox({ box: site.hwoBox, headingLevel: 2 })]));
      var reviewSection = reviews(prods);
      if (reviewSection) content.appendChild(reviewSection);
    }

    main.appendChild(picker);
    main.appendChild(content);
    render(new URLSearchParams(location.search).get("finish"));
  }).catch(GF.showLoadError);
})();

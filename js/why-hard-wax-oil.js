/* ==========================================================================
   Why Hard Wax Oil? (CLAUDE.md §4.6)
   Text comes from data/site.json "whyHwo". The table's price row reads the
   price ranges from data/finishes.json. The "Buy Fiddes" link reads the
   Fiddes product's productUrl from data/products.json (Gavin's file); until
   that exists, the buy button stays hidden.
   ========================================================================== */
(function () {
  "use strict";
  var GF = window.GF;
  var el = GF.el;

  // products.json is optional here: it may not exist yet.
  var productsPromise = GF.load("products").catch(function () { return null; });

  Promise.all([GF.ready, productsPromise]).then(function (results) {
    var data = results[0];
    var products = results[1];
    var site = data.site;
    var text = site.whyHwo || {};
    var labels = site.labels || {};
    var finishes = data.finishes.finishes || [];
    var main = document.getElementById("main");

    function finish(id) {
      return finishes.filter(function (f) { return f.id === id; })[0] || {};
    }

    function sourcesList(urls) {
      if (!urls || !urls.length) return null;
      return GF.accordion({
        title: text.sourcesLabel,
        headingLevel: 3,
        className: "accordion--small why-sources",
        content: el("ul", null, urls.map(function (url) {
          return el("li", null, [GF.link(url, url.replace(/^https?:\/\/(www\.)?/, ""))]);
        }))
      });
    }

    function section(id, heading, children, sources) {
      return el("section", { className: "why-section", "aria-labelledby": id }, [
        el("h2", { id: id, text: heading })
      ].concat(children, [sourcesList(sources)]));
    }

    // Find the Fiddes product in the hard wax oil category of products.json.
    function buyUrl() {
      var cta = text.cta || {};
      if (!products || !products.categories || !products.products) return null;
      var category = products.categories.filter(function (c) { return c.id === cta.buyCategory; })[0];
      if (!category) return null;
      var match = (category.products || [])
        .map(function (id) { return products.products[id]; })
        .filter(function (p) { return p && p.brand === cta.buyBrand && p.productUrl; })[0];
      return match ? match.productUrl : null;
    }

    function edgeBadge(edge, table) {
      if (edge === "even") return el("span", { className: "badge badge--tie", text: table.evenLabel });
      return GF.winnerBadge({ winner: table.edgeNames[edge], labels: labels });
    }

    function comparisonTable(table) {
      // showEdge: false in site.json hides the "Edge" column.
      var cols = (table.columns || []).slice(0, table.showEdge === false ? 3 : 4);
      var rows = (table.rows || []).map(function (row) {
        var hwoCell, polyCell;
        if (row.priceFrom === "finishes") {
          hwoCell = GF.specValue({ spec: finish("hard-wax-oil").priceRange, labels: labels });
          polyCell = GF.specValue({ spec: finish("polyurethane").priceRange, labels: labels });
        } else {
          hwoCell = row.hwo;
          polyCell = row.poly;
        }
        return el("tr", null, [
          el("th", { scope: "row", text: row.label }),
          el("td", { "data-label": cols[1] }, [hwoCell]),
          el("td", { "data-label": cols[2] }, [polyCell]),
          table.showEdge === false ? null : el("td", { "data-label": cols[3], className: "why-table__edge" }, [edgeBadge(row.edge, table)])
        ]);
      });
      return el("table", { className: "why-table" }, [
        el("thead", null, [el("tr", null, cols.map(function (c) { return el("th", { scope: "col", text: c }); }))]),
        el("tbody", null, rows)
      ]);
    }

    var what = text.whatItIs || {};
    var benefits = text.benefits || {};
    var poly = text.whenPoly || {};
    var table = text.table || {};
    var cta = text.cta || {};
    var buyHref = buyUrl();

    main.append(
      el("header", { className: "why-hero" }, [
        el("h1", { text: text.heading }),
        el("p", { className: "why-hero__lead", text: text.lead })
      ]),

      // 1. What it is and how it works
      section("why-what", what.heading, (what.paragraphs || []).map(function (p) { return el("p", { text: p }); }), what.sources),

      // 2. Benefits
      section("why-benefits", benefits.heading, [
        el("ul", { className: "benefit-list" }, (benefits.items || []).map(function (item) {
          return el("li", { className: "benefit" }, [
            el("h3", { className: "benefit__title", text: item.title }),
            el("p", { text: item.text })
          ]);
        }))
      ], benefits.sources),

      // 3. When poly might make sense (short and honest)
      section("why-poly", poly.heading, [
        el("p", { text: poly.intro }),
        el("ul", { className: "why-poly-list" }, (poly.items || []).map(function (i) { return el("li", { text: i }); }))
      ], poly.sources),

      // 4. Comparison table
      section("why-table", table.heading, [el("div", { className: "why-table-wrap" }, [comparisonTable(table)])], table.sources),

      // 5. Call to action
      el("section", { className: "why-cta", "aria-labelledby": "why-cta-heading" }, [
        el("h2", { id: "why-cta-heading", text: cta.heading }),
        el("div", { className: "why-cta__buttons" }, [
          el("a", { className: "btn", href: cta.compareHref, text: cta.compareLabel }),
          buyHref ? GF.link(buyHref, cta.buyLabel, { className: "btn" }) : null
        ])
      ])
    );
  }).catch(function () { /* layout.js already shows the load error */ });
})();

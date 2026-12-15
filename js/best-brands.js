/* ==========================================================================
   Quick verdict page (CLAUDE.md section 4.4): the short version of the
   comparison page. Text comes from data/comparison-pages.json
   ("bestBrands"); the winner and the reason come from the Best Overall
   entry for the finish in data/products.json. Nothing is typed in here.

   ?finish=<id> in the URL picks the finish type (e.g. ?finish=hard-wax-oil).
   Changing the dropdown redraws the page without reloading it.
   ========================================================================== */
(function () {
  "use strict";
  var GF = window.GF;
  var el = GF.el;

  Promise.all([GF.ready, GF.load("products"), GF.load("comparison-pages")]).then(function (r) {
    var site = r[0].site;
    var labels = site.labels || {};
    var compared = (r[0].finishes.finishes || []).filter(function (f) { return f.compared; });
    var catalog = r[1];
    var text = r[2].bestBrands || {};
    var main = document.getElementById("main");

    if (!compared.length) return;

    var content = el("div", { id: "verdict-content" });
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

    function render(finishId) {
      var finish = compared.filter(function (f) { return f.id === finishId; })[0] || compared[0];
      var category = (catalog.categories || []).filter(function (c) { return c.id === finish.id; })[0];
      var best = category && category.bestOverall;
      var product = best && catalog.products && catalog.products[best.productId];

      content.textContent = "";
      select.value = finish.id;
      document.title = GF.fill(text.titleTemplate, { finish: finish.name });
      content.appendChild(el("h1", { text: finish.name }));

      if (category && best && best.tie && !product) {
        content.appendChild(el("h2", { text: text.tieHeading }));
        content.appendChild(el("p", { text: best.summary || best.reason }));
        content.appendChild(GF.link("compare.html?finish=" + encodeURIComponent(finish.id), text.fullComparison, { className: "btn" }));
        return;
      }

      if (!category || !product) {
        var message = category ? text.noVerdict : text.noData;
        content.appendChild(el("p", { className: "compare-empty", text: GF.fill(message, { finish: finish.name }) }));
        if (category) content.appendChild(GF.link("compare.html?finish=" + encodeURIComponent(finish.id), text.fullComparison, { className: "btn" }));
        return;
      }

      var name = product.brand + " " + product.name;
      content.appendChild(el("div", { className: "verdict" }, [
        GF.placeholderCard({ brand: product.brand, name: product.name, labels: labels }),
        el("div", { className: "verdict__body" }, [
          GF.winnerBadge({ winner: name, labels: labels }),
          el("h2", { text: name }),
          el("h3", { text: text.whyHeading }),
          el("p", { text: best.summary || best.reason }),
          el("div", { className: "verdict__actions" }, [
            GF.link(product.productUrl, GF.fill(text.productLink, { brand: product.brand }), { className: "btn" }),
            GF.link("compare.html?finish=" + encodeURIComponent(finish.id), text.fullComparison, { className: "btn" })
          ])
        ])
      ]));
    }

    main.appendChild(picker);
    main.appendChild(content);
    render(new URLSearchParams(location.search).get("finish"));
  }).catch(GF.showLoadError);
})();

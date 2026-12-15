/* ==========================================================================
   Home page (CLAUDE.md §4.1). All text comes from data/site.json "home",
   and the finish cards come from data/finishes.json.
   ========================================================================== */
(function () {
  "use strict";
  var GF = window.GF;
  var el = GF.el;

  GF.ready.then(function (data) {
    var home = data.site.home || {};
    var main = document.getElementById("main");

    // 1. Headline + pitch
    var hero = el("section", { className: "home-hero" }, [
      el("h1", { text: home.headline }),
      el("p", { className: "home-hero__pitch", text: home.pitch }),
      // The Fiddes USA connection, up front as well as in the footer.
      data.site.disclosure
        ? el("p", { className: "home-hero__disclosure" }, [
            data.site.disclosure + " ",
            home.disclosureLinkHref ? el("a", { href: home.disclosureLinkHref, text: home.disclosureLinkLabel }) : null
          ])
        : null
    ]);

    // 2. Three buttons (A, B, C)
    var buttons = el("div", { className: "home-buttons" }, (home.buttons || []).map(function (b) {
      return el("a", { className: "btn home-buttons__btn", href: b.href }, [
        el("span", { className: "home-buttons__label", text: b.label }),
        b.hint ? el("span", { className: "home-buttons__hint", text: b.hint }) : null
      ]);
    }));

    // 3. "Why hard wax oil?" teaser
    var t = home.hwoTeaser || {};
    var teaser = t.heading && t.body
      ? el("section", { className: "home-teaser", "aria-labelledby": "home-teaser-heading" }, [
          el("h2", { id: "home-teaser-heading", text: t.heading }),
          el("p", { text: t.body }),
          el("a", { href: t.linkHref, className: "home-teaser__link", text: t.linkLabel })
        ])
      : null;

    // 4. One card per finish type the site compares
    var compared = (data.finishes.finishes || []).filter(function (f) { return f.compared; });
    var cards = compared.length
      ? el("section", { className: "home-finishes", "aria-labelledby": "home-finishes-heading" }, [
          el("h2", { id: "home-finishes-heading", text: home.finishCardsHeading }),
          el("ul", { className: "finish-cards" }, compared.map(function (f) {
            return el("li", null, [
              el("a", { className: "finish-card", href: "compare.html?finish=" + encodeURIComponent(f.id) }, [
                el("h3", { className: "finish-card__name", text: f.name }),
                f.whatItIs ? el("p", { className: "finish-card__text", text: f.whatItIs }) : null,
                el("span", { className: "finish-card__cta", text: home.finishCardLinkLabel })
              ])
            ]);
          }))
        ])
      : null;

    main.append(hero, buttons);
    if (teaser) main.append(teaser);
    if (cards) main.append(cards);
  }).catch(function () { /* layout.js already shows the load error */ });
})();

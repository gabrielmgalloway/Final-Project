/* Reference page for the shared pieces. Fake data only. See CLAUDE.md §11 "Shared pieces and the test page". */
(function () {
  "use strict";
  var GF = window.GF;
  var el = GF.el;

  Promise.all([GF.ready, GF.load("demo")]).then(function (results) {
    var site = results[0].site;
    var demo = results[1];
    var labels = site.labels;
    var main = document.getElementById("main");

    function section(title, children) {
      return el("section", { style: "margin-bottom: var(--space-6)" }, [el("h2", { text: title })].concat(children));
    }

    main.append(
      el("h1", { text: demo.title }),
      el("p", { className: "muted", text: demo.intro }),

      section(demo.sections.type, [
        el("h1", { text: demo.type.h1 }),
        el("h2", { text: demo.type.h2 }),
        el("h3", { text: demo.type.h3 }),
        el("h4", { text: demo.type.h4 }),
        el("p", null, [demo.type.body + " ", el("a", { href: "#main", text: demo.type.linkText }), "."]),
        el("p", { className: "muted", text: demo.type.muted })
      ]),

      section(demo.sections.buttons, [
        el("a", { className: "btn", href: "#main", text: demo.buttonLabel })
      ]),

      section(demo.sections.badges, [
        el("div", { style: "display:flex; flex-wrap:wrap; gap:var(--space-3)" },
          demo.badges.map(function (b) { return GF.winnerBadge({ winner: b.winner, labels: labels }); }))
      ]),

      section(demo.sections.accordion, [
        el("div", null, demo.accordions.map(function (a, i) {
          return GF.accordion({
            title: [a.title, GF.winnerBadge({ winner: a.winner, labels: labels })].reduce(function (frag, part) {
              frag.append(typeof part === "string" ? el("span", { text: part }) : part);
              return frag;
            }, document.createDocumentFragment()),
            content: a.body,
            open: i === 0
          });
        }))
      ]),

      section(demo.sections.specs, demo.specs.map(function (row) {
        return el("p", null, [el("strong", { text: row.label + ": " }), GF.specValue({ spec: row.spec, labels: labels })]);
      })),

      section(demo.sections.cards, [
        el("div", { style: "display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:var(--space-4)" },
          demo.cards.map(function (c) { return GF.placeholderCard({ brand: c.brand, name: c.name, labels: labels }); }))
      ]),

      section(demo.sections.hwo, [GF.hwoBox({ box: site.hwoBox, headingLevel: 3 })])
    );
  }).catch(GF.showLoadError);
})();

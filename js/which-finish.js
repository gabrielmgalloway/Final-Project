/* ==========================================================================
   Which Finish Should I Use? (CLAUDE.md §4.2)
   Text comes from data/site.json "whichFinish"; finish types from
   data/finishes.json. Picking an option shows the finishes whose
   pickerTags include it; the one whose recommendedFor includes it is
   shown first as "Our pick". The hard wax oil vs. poly box follows
   polyurethane wherever polyurethane is shown.
   ?for=<tag> in the URL preselects an option (e.g. ?for=floors).
   ========================================================================== */
(function () {
  "use strict";
  var GF = window.GF;
  var el = GF.el;

  GF.ready.then(function (data) {
    var site = data.site;
    var text = site.whichFinish || {};
    var labels = site.labels || {};
    var finishes = data.finishes.finishes || [];
    var main = document.getElementById("main");

    var summary = el("p", { className: "picker-summary", "aria-live": "polite" });
    var results = el("div", { className: "finish-results" });

    /* ---------- Picker (native radio buttons, styled as buttons) ---------- */

    var options = text.options || [];
    var picker = el("fieldset", { className: "picker" }, [
      el("legend", { className: "picker__legend", text: text.pickerLegend }),
      el("div", { className: "picker__options" }, options.map(function (opt) {
        var id = "pick-" + opt.tag;
        return el("div", { className: "picker__option" }, [
          el("input", { type: "radio", name: "finish-for", id: id, value: opt.tag, className: "picker__input" }),
          el("label", { for: id, className: "picker__label", text: opt.label })
        ]);
      }))
    ]);

    picker.addEventListener("change", function (e) {
      if (e.target.name !== "finish-for") return;
      show(e.target.value);
      var url = new URL(location.href);
      url.searchParams.set("for", e.target.value);
      history.replaceState(null, "", url);
    });

    /* ---------- One finish ---------- */

    function list(items) {
      return el("ul", null, (items || []).map(function (item) { return el("li", { text: item }); }));
    }

    function levelText(level) {
      if (!level) return "";
      return level.note ? level.level + ". " + level.note : level.level;
    }

    function fact(term, detail) {
      return [el("dt", { text: term }), el("dd", null, [detail])];
    }

    function finishCard(finish, tag) {
      var isPick = tag !== "all" && (finish.recommendedFor || []).indexOf(tag) !== -1;
      var headingId = "finish-" + finish.id;

      return el("article", { className: "finish-result" + (isPick ? " finish-result--pick" : ""), "aria-labelledby": headingId }, [
        el("div", { className: "finish-result__head" }, [
          el("h3", { id: headingId, text: finish.name }),
          isPick ? el("span", { className: "badge badge--winner", text: text.ourPick }) : null
        ]),
        // 1. What it is
        el("p", { className: "finish-result__what", text: finish.whatItIs }),
        // 2. Best for
        el("dl", { className: "finish-facts" }, fact(text.bestFor, (finish.bestFor || []).join(", "))),
        // 3. Pros and cons
        el("div", { className: "pros-cons" }, [
          el("div", { className: "pros-cons__col" }, [el("h4", { text: text.pros }), list(finish.pros)]),
          el("div", { className: "pros-cons__col" }, [el("h4", { text: text.cons }), list(finish.cons)])
        ]),
        // 4. Durability and maintenance, 5. Price range
        el("dl", { className: "finish-facts" }, []
          .concat(fact(text.durability, levelText(finish.durability)))
          .concat(fact(text.maintenance, levelText(finish.maintenance)))
          .concat(fact(text.priceRange, GF.specValue({ spec: finish.priceRange, labels: labels })))),
        // 6. Compare brands (only for finish types the site compares)
        finish.compared
          ? el("a", { className: "btn", href: "compare.html?finish=" + encodeURIComponent(finish.id), text: text.compareButton })
          : null,
        // Where the descriptions came from
        (finish.sources || []).length
          ? GF.accordion({
              title: text.sources,
              headingLevel: 4,
              className: "accordion--small finish-result__sources",
              content: el("ul", null, finish.sources.map(function (url) {
                return el("li", null, [GF.link(url, url.replace(/^https?:\/\/(www\.)?/, ""))]);
              }))
            })
          : null
      ]);
    }

    /* ---------- Show the finishes for one option ---------- */

    function show(tag) {
      var option = options.filter(function (o) { return o.tag === tag; })[0];
      if (!option) return;

      var matches = tag === "all"
        ? finishes.slice()
        : finishes.filter(function (f) { return (f.pickerTags || []).indexOf(tag) !== -1; });

      // Our pick first; everything else keeps the order in finishes.json.
      matches.sort(function (a, b) {
        var aPick = (a.recommendedFor || []).indexOf(tag) !== -1 ? 0 : 1;
        var bPick = (b.recommendedFor || []).indexOf(tag) !== -1 ? 0 : 1;
        return aPick - bPick;
      });

      results.replaceChildren();
      matches.forEach(function (finish) {
        results.appendChild(finishCard(finish, tag));
        if (finish.id === "polyurethane") {
          results.appendChild(GF.hwoBox({ box: site.hwoBox, headingLevel: 3 }));
        }
      });
      summary.textContent = GF.fill(tag === "all" ? text.resultsSummaryAll : text.resultsSummary, { count: matches.length, option: option.label });
    }

    main.append(el("h1", { text: text.heading }), picker, summary, results);

    var initial = new URLSearchParams(location.search).get("for");
    var initialInput = initial && picker.querySelector('input[value="' + CSS.escape(initial) + '"]');
    if (initialInput) {
      initialInput.checked = true;
      show(initial);
    } else {
      summary.textContent = text.prompt || "";
    }
  }).catch(function () { /* layout.js already shows the load error */ });
})();

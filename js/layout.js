/* ==========================================================================
   Grain & Finish — shared layout and components.
   Load after data.js. Builds the top bar, sidebar and footer on every page,
   and provides the shared pieces pages use:

   GF.ready                    -> Promise of { site, finishes } once the layout is drawn.
                                  Page scripts start with GF.ready.then(...)
   GF.accordion(opts)          -> dropdown section (keyboard + aria-expanded)
   GF.winnerBadge(opts)        -> "Winner: X" / "Tie" / "N/A for this product type"
   GF.placeholderCard(opts)    -> 4:3 placeholder image card
   GF.hwoBox(opts)             -> "Why hard wax oil over polyurethane?" box
   GF.specValue(opts)          -> a spec value with its status label and source link

   All visible text comes from data/site.json and data/finishes.json.
   ========================================================================== */
(function () {
  "use strict";

  var GF = window.GF;
  var el = GF.el;
  var idCount = 0;

  function uid(prefix) {
    idCount += 1;
    return prefix + "-" + idCount;
  }

  function currentPage() {
    return location.pathname.split("/").pop() || "index.html";
  }

  function currentFinish() {
    return new URLSearchParams(location.search).get("finish");
  }

  // Finish types the site compares, for the sidebar and mobile dropdown.
  function comparedFinishes(finishes) {
    return (finishes.finishes || []).filter(function (f) { return f.compared; });
  }

  function compareHref(finish) {
    return "compare.html?finish=" + encodeURIComponent(finish.id);
  }

  /* ---------- Shared components ---------- */

  // opts: { title (string or node), content (node, string, or array),
  //         open (bool), headingLevel (2-6, default 3), className }
  GF.accordion = function (opts) {
    var panelId = uid("panel");
    var buttonId = uid("accordion");
    var open = !!opts.open;

    var button = el("button", {
      type: "button",
      id: buttonId,
      className: "accordion__button",
      "aria-expanded": String(open),
      "aria-controls": panelId
    }, [
      el("span", { className: "accordion__title" }, [opts.title]),
      el("span", { className: "accordion__icon", "aria-hidden": "true" })
    ]);

    var content = typeof opts.content === "string" ? el("p", { text: opts.content }) : opts.content;
    var panel = el("div", {
      id: panelId,
      className: "accordion__panel",
      role: "region",
      "aria-labelledby": buttonId,
      hidden: !open
    }, content);

    // A native <button> already toggles on Enter and Space.
    button.addEventListener("click", function () {
      var isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      panel.hidden = isOpen;
    });

    var level = Math.min(Math.max(opts.headingLevel || 3, 2), 6);
    return el("div", { className: "accordion " + (opts.className || "") }, [
      el("h" + level, { className: "accordion__heading" }, [button]),
      panel
    ]);
  };

  // opts: { winner: product name | "tie" | "n/a", labels: site.labels }
  // Same look whichever brand wins.
  GF.winnerBadge = function (opts) {
    var labels = opts.labels || {};
    if (opts.winner === "tie") return el("span", { className: "badge badge--tie", text: labels.tie });
    if (opts.winner === "n/a") return el("span", { className: "badge badge--na", text: labels.notApplicable });
    return el("span", {
      className: "badge badge--winner",
      text: GF.fill(labels.winner, { name: opts.winner })
    });
  };

  // opts: { brand, name, labels: site.labels }
  GF.placeholderCard = function (opts) {
    var labels = opts.labels || {};
    return el("div", {
      className: "placeholder-card",
      role: "img",
      "aria-label": GF.fill(labels.placeholderAlt, { brand: opts.brand, name: opts.name })
    }, [
      el("div", { className: "placeholder-card__inner", "aria-hidden": "true" }, [
        el("span", { className: "placeholder-card__brand", text: opts.brand }),
        el("span", { className: "placeholder-card__name", text: opts.name })
      ])
    ]);
  };

  // opts: { spec: { value, unit, source, sources, verified }, labels: site.labels }
  //   value null          -> "Not published"
  //   verified false      -> value + visible "Not verified yet" label
  //   verified true       -> value
  // A source link is shown for spec.source, or one per URL in spec.sources
  // ("Source 1", "Source 2", ... when there's more than one).
  GF.specValue = function (opts) {
    var spec = opts.spec || {};
    var labels = opts.labels || {};
    var parts = [];
    if (spec.value === null || spec.value === undefined || spec.value === "") {
      parts.push(el("span", { className: "status-label status-label--not-published", text: labels.notPublished }));
    } else {
      parts.push(el("span", { className: "spec-value__value", text: spec.unit ? spec.value + " " + spec.unit : String(spec.value) }));
      if (spec.verified !== true) {
        parts.push(el("span", { className: "status-label status-label--unverified", text: labels.notVerified }));
      }
    }
    var sources = [].concat(spec.sources || [], spec.source || []);
    sources.forEach(function (url, i) {
      var label = sources.length > 1 ? GF.fill(labels.sourceNumbered, { n: i + 1 }) : labels.source;
      parts.push(GF.link(url, label, { className: "spec-value__source" }));
    });
    return el("span", { className: "spec-value" }, parts);
  };

  // opts: { box: site.hwoBox, headingLevel }
  // A collapsed card, not a pop-up. Expands to a paragraph + "Learn more".
  GF.hwoBox = function (opts) {
    var box = opts.box || {};
    if (!box.title || !box.body) return document.createDocumentFragment(); // nothing to show until the text is written
    return GF.accordion({
      title: box.title,
      headingLevel: opts.headingLevel || 2,
      className: "hwo-box",
      content: [
        el("p", { text: box.body }),
        el("a", { className: "btn", href: box.learnMoreHref, text: box.learnMoreLabel })
      ]
    });
  };

  /* ---------- Top bar ---------- */

  function navList(site, className) {
    var page = currentPage();
    return el("nav", { className: "site-nav " + (className || ""), "aria-label": site.labels.mainNav }, [
      el("ul", null, (site.nav || []).map(function (item) {
        return el("li", null, [
          GF.link(item.href, item.label, { "aria-current": item.href === page ? "page" : null })
        ]);
      }))
    ]);
  }

  function finishList(finishes) {
    var page = currentPage();
    var current = currentFinish();
    return el("ul", { className: "finish-list" }, comparedFinishes(finishes).map(function (f) {
      var isCurrent = page === "compare.html" && current === f.id;
      return el("li", null, [
        el("a", { href: compareHref(f), text: f.name, "aria-current": isCurrent ? "page" : null })
      ]);
    }));
  }

  // A small-screen toggle button and the panel it opens.
  function headerToggle(label, icon, panel) {
    var button = el("button", {
      type: "button",
      className: "header-toggle",
      "aria-expanded": "false",
      "aria-controls": panel.id
    }, [
      el("span", { className: "header-toggle__icon", "aria-hidden": "true", text: icon }),
      el("span", { text: label })
    ]);
    button.addEventListener("click", function () {
      var willOpen = button.getAttribute("aria-expanded") !== "true";
      closeHeaderPanels();
      button.setAttribute("aria-expanded", String(willOpen));
      panel.classList.toggle("is-open", willOpen);
    });
    return button;
  }

  function closeHeaderPanels() {
    document.querySelectorAll(".header-toggle").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
    document.querySelectorAll(".header-panel").forEach(function (p) { p.classList.remove("is-open"); });
  }

  function buildHeader(site, finishes) {
    var menuPanel = el("div", { id: "menu-panel", className: "header-panel" }, [navList(site)]);
    var finishPanel = el("div", { id: "finish-panel", className: "header-panel" }, [
      el("nav", { "aria-label": site.labels.finishTypes }, [finishList(finishes)])
    ]);

    var header = el("header", { className: "site-header" }, [
      el("div", { className: "site-header__inner" }, [
        el("a", { className: "site-logo", href: "index.html", text: site.siteName }),
        navList(site, "site-nav--desktop"),
        headerToggle(site.labels.finishTypes, "▾", finishPanel),
        headerToggle(site.labels.menu, "☰", menuPanel),
        finishPanel,
        menuPanel
      ])
    ]);

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var openButton = header.querySelector('.header-toggle[aria-expanded="true"]');
      if (!openButton) return;
      closeHeaderPanels();
      openButton.focus();
    });

    return header;
  }

  /* ---------- Sidebar ---------- */

  function buildSidebar(site, finishes) {
    var headingId = uid("sidebar-heading");
    return el("aside", { className: "sidebar" }, [
      el("nav", { "aria-labelledby": headingId }, [
        el("h2", { id: headingId, className: "sidebar__heading", text: site.labels.finishTypes }),
        finishList(finishes)
      ])
    ]);
  }

  /* ---------- Footer ---------- */

  function buildFooter(site) {
    var footer = site.footer || {};
    var how = site.howWePickWinners || {};
    return el("footer", { className: "site-footer" }, [
      el("div", { className: "site-footer__inner" }, [
        el("p", { className: "footer-name", text: footer.copyright }),
        navList(site),
        site.disclosure ? el("p", { text: site.disclosure }) : null,
        site.lastUpdated
          ? el("p", { className: "footer-meta", text: GF.fill(site.labels.lastUpdated, { date: GF.formatDate(site.lastUpdated) }) })
          : null,
        how.label && how.body
          ? GF.accordion({ title: how.label, content: how.body, headingLevel: 2, className: "accordion--small" })
          : null
      ])
    ]);
  }

  /* ---------- Put it together ---------- */

  function buildLayout(site, finishes) {
    site.labels = site.labels || {};
    var main = document.getElementById("main");

    document.body.prepend(
      el("a", { className: "skip-link", href: "#main", text: site.labels.skipToContent }),
      buildHeader(site, finishes)
    );

    var layout = el("div", { className: "layout" }, [buildSidebar(site, finishes)]);
    main.parentNode.insertBefore(layout, main);
    layout.appendChild(main);
    main.setAttribute("tabindex", "-1"); // so the skip link moves focus here

    document.body.appendChild(buildFooter(site));
  }

  GF.ready = GF.loadAll(["site", "finishes"]).then(function (data) {
    var site = data[0];
    var finishes = data[1];
    buildLayout(site, finishes);
    return { site: site, finishes: finishes };
  });

  GF.ready.catch(GF.showLoadError);
})();

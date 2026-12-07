/* ==========================================================================
   About (CLAUDE.md §4.7)
   Text comes from data/site.json "about". The Fiddes USA connection uses
   site.json "disclosure" (the same line as the footer) and stays hidden
   while it's empty (wording pending Tom). The source list is collected
   from every data file, so it stays current as products are added.
   ========================================================================== */
(function () {
  "use strict";
  var GF = window.GF;
  var el = GF.el;

  // products.json is Gavin's file and may not exist yet.
  var productsPromise = GF.load("products").catch(function () { return null; });

  // Collect every "source" / "sources" URL anywhere inside a data file.
  function collectSources(value, found) {
    if (Array.isArray(value)) {
      value.forEach(function (v) { collectSources(v, found); });
    } else if (value && typeof value === "object") {
      Object.keys(value).forEach(function (key) {
        var v = value[key];
        if ((key === "source" || key === "sources") && v) {
          [].concat(v).forEach(function (url) {
            if (typeof url === "string" && /^https?:\/\//.test(url)) found[url] = true;
          });
        } else {
          collectSources(v, found);
        }
      });
    }
    return found;
  }

  Promise.all([GF.ready, productsPromise]).then(function (results) {
    var data = results[0];
    var products = results[1];
    var site = data.site;
    var about = site.about || {};
    var who = about.who || {};
    var connection = about.connection || {};
    var info = about.data || {};
    var main = document.getElementById("main");

    function paragraphs(list) {
      return (list || []).map(function (p) { return el("p", { text: p }); });
    }

    var found = {};
    collectSources(site, found);
    collectSources(data.finishes, found);
    if (products) collectSources(products, found);
    var urls = Object.keys(found).sort(function (a, b) {
      return a.replace(/^https?:\/\/(www\.)?/, "").localeCompare(b.replace(/^https?:\/\/(www\.)?/, ""));
    });

    // filter(Boolean) drops the hidden sections; append() would print "null".
    main.append.apply(main, [
      el("h1", { text: about.heading }),

      // 1. Who made the site and why
      el("section", { className: "about-section", "aria-labelledby": "about-who" }, [
        el("h2", { id: "about-who", text: who.heading })
      ].concat(paragraphs(who.paragraphs))),

      // 2. The Fiddes USA connection (hidden until the disclosure wording is in site.json)
      site.disclosure
        ? el("section", { className: "about-section about-disclosure", "aria-labelledby": "about-connection" }, [
            el("h2", { id: "about-connection", text: connection.heading }),
            el("p", { text: site.disclosure })
          ])
        : null,

      // 3. Data sources and last-updated date
      el("section", { className: "about-section", "aria-labelledby": "about-data" }, [
        el("h2", { id: "about-data", text: info.heading })
      ].concat(paragraphs(info.paragraphs), [
        site.lastUpdated
          ? el("p", { className: "about-updated", text: GF.fill(site.labels.lastUpdated, { date: GF.formatDate(site.lastUpdated) }) })
          : null,
        urls.length
          ? GF.accordion({
              title: GF.fill(info.allSourcesLabel, { count: urls.length }),
              headingLevel: 3,
              className: "accordion--small about-sources",
              content: el("ul", null, urls.map(function (url) {
                return el("li", null, [GF.link(url, url.replace(/^https?:\/\/(www\.)?/, ""))]);
              }))
            })
          : null
      ]))
    ].filter(Boolean));
  }).catch(function () { /* layout.js already shows the load error */ });
})();

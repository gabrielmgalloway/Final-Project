/* ==========================================================================
   Grain & Finish — data loader and small shared helpers.
   Every page loads this first. Everything lives on one global: window.GF.

   GF.load("site")             -> Promise of data/site.json (cached)
   GF.loadAll(["site", ...])   -> Promise of an array, same order
   GF.el(tag, attrs, children) -> builds a DOM element
   GF.link(href, text, attrs)  -> <a>; external links open in a new tab
   GF.fill(template, values)   -> "Hi {name}" + {name: "Tom"} -> "Hi Tom"
   GF.formatDate("2026-12-06") -> "December 6, 2026"

   The data folder is "data/" unless the <body> says otherwise, e.g.
   <body data-data-dir="data/other/"> (handy for testing with sample data).
   ========================================================================== */
(function () {
  "use strict";

  var GF = (window.GF = window.GF || {});
  var cache = {};

  GF.dataDir = (document.body && document.body.dataset.dataDir) || "data/";

  GF.load = function (name) {
    if (!cache[name]) {
      cache[name] = fetch(GF.dataDir + name + ".json").then(function (res) {
        if (!res.ok) throw new Error("Could not load " + GF.dataDir + name + ".json (" + res.status + ")");
        return res.json();
      });
    }
    return cache[name];
  };

  GF.loadAll = function (names) {
    return Promise.all(names.map(GF.load));
  };

  GF.el = function (tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      var value = attrs[key];
      if (value === null || value === undefined || value === false) return;
      if (key === "text") node.textContent = value;
      else if (key === "className") node.className = value;
      else if (key.slice(0, 2) === "on" && typeof value === "function") node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value === true ? "" : value);
    });
    [].concat(children || []).forEach(function (child) {
      if (child === null || child === undefined || child === false) return;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  };

  GF.isExternal = function (href) {
    try {
      return new URL(href, location.href).origin !== location.origin;
    } catch (e) {
      return false;
    }
  };

  GF.link = function (href, text, attrs) {
    var a = GF.el("a", Object.assign({ href: href, text: text }, attrs || {}));
    if (GF.isExternal(href)) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  };

  GF.fill = function (template, values) {
    return String(template || "").replace(/\{(\w+)\}/g, function (match, key) {
      return values && values[key] !== undefined ? values[key] : match;
    });
  };

  GF.formatDate = function (iso) {
    var parts = String(iso || "").split("-").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return iso || "";
    var date = new Date(parts[0], parts[1] - 1, parts[2]); // local date, no timezone shift
    return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  };

  // Shown when the JSON can't load, most often because the page was opened
  // by double-clicking instead of through a web server. This is the one bit
  // of text in code: if the data can't load, its text can't either.
  GF.showLoadError = function (error) {
    var main = document.getElementById("main") || document.body;
    main.prepend(
      GF.el("div", { className: "load-error", role: "alert" }, [
        GF.el("p", { text: "This page couldn't load its content." }),
        GF.el("p", {
          className: "muted",
          text: "If you opened the file directly, start a local server instead (python3 -m http.server) and open http://localhost:8000. Details: " + error.message
        })
      ])
    );
  };
})();

// meowing.org platform (Mist Scans, GenzToon since Dec 2026): series at /<slug>, chapters at /<slug>-chapter-N.
// Chapter list = /?_chapters_html=1&series_uid=…&series_slug=… (JSON with rows_html, every chapter at once).
// meowSource({})
function meowSource(cfg) {
  function page(slug) { return memo("page:" + slug, function () { return http.get(SRC.base + "/" + slug); }); }
  function meta(h, p) {
    var m = new RegExp('<meta\\s+(?:property|name)="' + p + '"\\s+content="([^"]*)"').exec(h);
    return m ? util.unescape(m[1]) : null;
  }

  return {
    details: function (slug) {
      var h = page(slug);
      var t = /<h1[^>]*>\s*([^<]+?)\s*<\/h1>/.exec(h);
      var g = /"genre"\s*:\s*\[([^\]]*)\]/.exec(h);
      var genres = [];
      if (g) { var r = /"([^"]+)"/g, m; while ((m = r.exec(g[1]))) genres.push(m[1].trim()); }
      return {
        title: t ? util.unescape(t[1]) : null,
        cover: meta(h, "og:image"),
        genres: genres,
        description: meta(h, "og:description"),
      };
    },

    chapters: function (slug) {
      var h = page(slug);
      var u = /id="chapters-list"[^>]*data-series-uid="([^"]+)"/.exec(h) || /data-series-uid="([0-9a-f]{8,})"/.exec(h);
      if (!u) throw new Error("Series not found on " + SRC.name);
      var rows = http.json(SRC.base + "/?_chapters_html=1&series_uid=" + encodeURIComponent(u[1]) + "&series_slug=" + encodeURIComponent(slug),
        { referer: SRC.base + "/" + slug }).rows_html || "";
      return html.parse(rows).select("a.chapter-row").map(function (a) {
        if (a.attr("data-ch-locked") === "1") return null; // paid / coin chapters
        var path = a.attr("data-ch-url") || a.attr("href");
        if (!path) return null;
        var label = a.attr("data-ch-label").trim();
        var m = /chapter\s+(\d+(?:\.\d+)?)/i.exec(label) || /-chapter-(\d+(?:[.-]\d+)?)$/.exec(path);
        if (!m) return null;
        var n = parseFloat(m[1].replace("-", "."));
        return { url: SRC.base + path, name: label || "Chapter " + n, number: n, date: a.attr("data-ch-date") || null };
      }).filter(Boolean);
    },

    pages: function (slug, url) {
      var d = html.parse(http.get(url, { referer: SRC.base + "/" + slug }), url);
      return d.select("img.reader-page").map(function (img, i) {
        var s = (img.attr("data-src") || img.attr("src")).trim();
        if (!/^https?:/.test(s)) return null;
        // AVIF isn't decoded on every Android: through wsrv.nl as WebP
        if (/\.avif$/i.test(s.split("?")[0])) s = "https://wsrv.nl/?url=" + s + "&output=webp";
        return [parseInt(img.attr("data-page"), 10) || i, s];
      }).filter(Boolean).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; });
    },
  };
}

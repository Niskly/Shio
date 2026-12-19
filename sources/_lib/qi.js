// Qi Manga / EzManga: same platform (/series/{slug}, /chapters, /chapters/{c}).
// qiSource({ api: "https://api.qimanga.com/api/v1" })
function qiSource(cfg) {
  var H = { headers: { Origin: SRC.base } };
  var enc = encodeURIComponent;

  return {
    details: function (slug) {
      var r = http.json(cfg.api + "/series/" + enc(slug), H);
      if (!r || typeof r !== "object") throw new Error("Series not found on " + SRC.name);
      var c = r.cover || "";
      var cover = !c ? null : /^https?:/.test(c) ? c : c.indexOf("//") === 0 ? "https:" + c : SRC.base + "/" + c.replace(/^\/+/, "");
      return {
        title: r.title, cover: cover, status: util.cap(r.status), description: r.description,
        genres: (r.type ? [r.type] : []).concat((r.genres || []).map(function (g) { return g && g.name; }).filter(Boolean)),
      };
    },

    chapters: function (slug) {
      var out = [], page = 1, total = 1;
      while (page <= total && page <= 60) {
        var d = http.json(cfg.api + "/series/" + enc(slug) + "/chapters?page=" + page + "&perPage=100&sort=desc", H);
        total = d.totalPages || 1;
        var batch = d.data || [];
        if (!batch.length) break;
        batch.forEach(function (c) {
          var free = c.isFree, price = c.price || 0;
          var locked = c.isLocked === true || free === false || (c.requiresPurchase === true && free !== true) || (price > 0 && free !== true);
          if (locked || !c.slug) return;
          var m = /chapter-([\d.]+)\s*$/i.exec(c.slug);
          var n = c.number != null ? Number(c.number) : m ? parseFloat(m[1]) : null;
          if (n == null || isNaN(n)) return;
          out.push({ url: SRC.base + "/series/" + slug + "/" + c.slug, name: util.chapterName(n, c.title), number: n, date: c.createdAt });
        });
        page++;
      }
      return out;
    },

    pages: function (slug, url) {
      var parts = url.split("/series/")[1].split("/");
      var d = http.json(cfg.api + "/series/" + enc(parts[0]) + "/chapters/" + enc(parts[1] || ""), H);
      return (d.images || [])
        .map(function (img, i) { return img && img.url ? [img.order != null ? img.order : i, img.url] : null; })
        .filter(Boolean)
        .sort(function (a, b) { return a[0] - b[0]; })
        .map(function (x) { return x[1]; });
    },
  };
}

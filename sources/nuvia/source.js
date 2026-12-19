// Nuvia Toon (nuvia-api). The site is often down (HTTP 522).
var API = SRC.base + "/api";
function comic(slug) {
  return memo("comic:" + slug, function () {
    var d = http.json(API + "/comics/" + slug).data;
    if (!d) throw new Error("Not found");
    return d;
  });
}

source = {
  details: function (slug) {
    var d = comic(slug);
    return {
      title: d.title, cover: d.coverUrl || d.coverThumbUrl, status: util.cap(d.seriesStatus), description: d.description,
      genres: (d.genres || []).map(function (g) { return (g && g.name) || (typeof g === "string" ? g : null); }).filter(Boolean),
    };
  },

  chapters: function (slug) {
    var d = comic(slug);
    var list = d.chapters || d.latestChapters || [];
    return list.map(function (c) {
      if ((c.priceCoins || 0) > 0 || c.number == null) return null;
      var n = Number(c.number);
      var url = SRC.base + "/comics/" + slug + "/chapter/" + n;
      if (c.id) cache.set("cid:" + url, String(c.id));
      return { url: url, name: util.chapterName(n, c.title), number: n, date: c.publishedAt };
    }).filter(Boolean);
  },

  pages: function (slug, url) {
    var cid = cache.get("cid:" + url);
    if (!cid) { source.chapters(slug); cid = cache.get("cid:" + url); }
    if (!cid) throw new Error("Chapter not found");
    var d = http.json(API + "/comic-chapters/" + cid + "/content").data || {};
    return (d.pages || []).map(function (p) { return (p && p.url) || (typeof p === "string" ? p : null); })
      .filter(function (u) { return u && /^https?:/.test(u); });
  },
};

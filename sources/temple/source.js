// Temple Toons: everything via /api/comic.
function data(slug) {
  return memo("comic:" + slug, function () {
    var d = http.json(SRC.base + "/api/comic/" + slug);
    if (!d || typeof d !== "object") throw new Error("Not found");
    return d;
  });
}

source = {
  details: function (slug) {
    var d = data(slug);
    var genres = (d.badge ? String(d.badge).split(/[\s+]+/) : []).concat((d.tag_series || []).map(function (t) {
      return (t && t.tag && t.tag.name) || (t && t.name);
    })).map(function (g) { return String(g || "").trim(); }).filter(Boolean);
    return { title: d.title, cover: d.thumbnail, status: d.status, description: d.description, genres: genres };
  },

  chapters: function (slug) {
    var d = data(slug), ss = d.series_slug || slug, out = [];
    (d.Season || []).forEach(function (s) {
      (s.Chapter || []).forEach(function (c) {
        if ((c.price || 0) > 0 || !c.chapter_slug || c.index == null) return;
        var n = Number(c.index);
        out.push({ url: SRC.base + "/comic/" + ss + "/" + c.chapter_slug, name: util.chapterName(n, c.chapter_title), number: n, date: c.created_at });
      });
    });
    return out;
  },

  pages: function (slug, url) {
    var p = url.split("/comic/")[1].split("/");
    var d = http.json(SRC.base + "/api/comic/" + p[0] + "/" + (p[1] || ""));
    if (d.paywalled === true || (d.price || 0) > 0) throw new Error("This chapter is locked");
    return ((d.chapter_data && d.chapter_data.images) || []).map(function (i) { return (i && i.url) || i; })
      .filter(function (u) { return typeof u === "string" && /^https?:/.test(u); });
  },
};

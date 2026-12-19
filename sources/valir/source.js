// Valir Scans: /api/ai catalogue, pages from the chapter page RSC payload.
var API = SRC.base + "/api/ai";
function data(slug) {
  return memo("series:" + slug, function () {
    var r = http.json(API + "/series/" + encodeURIComponent(slug));
    var d = (r && r.data) || r;
    if (!d || typeof d !== "object") throw new Error("Not found");
    return d;
  });
}

source = {
  details: function (slug) {
    var d = data(slug);
    return {
      title: d.title, cover: d.cover_image, status: util.cap(d.status), description: d.description, author: d.author,
      genres: (d.genres || []).map(function (g) { return typeof g === "string" ? g : g && g.name; }).filter(Boolean),
    };
  },

  chapters: function (slug) {
    var d = data(slug), s = d.slug || slug;
    var list = d.chapters || [];
    if ((d.chapter_count || 0) > list.length) {
      var all = [];
      for (var p = 1; p <= 50; p++) {
        var r = http.json(API + "/series/" + encodeURIComponent(s) + "/chapters?page=" + p + "&limit=100");
        var items = r.chapters || [];
        if (!items.length) break;
        all = all.concat(items);
        if (!(r.pagination && r.pagination.has_more === true)) break;
        util.sleep(250);
      }
      if (all.length) list = all;
    }
    var now = Date.now();
    return list.map(function (c) {
      if (c.number == null) return null;
      var early = c.early_access_until ? Date.parse(c.early_access_until) : NaN;
      if (c.is_premium === true || c.is_free === false || (!isNaN(early) && early > now)) return null;
      var n = Number(c.number);
      var u = c.url;
      var url = !u ? SRC.base + "/series/comic/" + s + "/chapter/" + n : /^https?:/.test(u) ? u : SRC.base + "/" + u.replace(/^\/+/, "");
      return { url: url, name: util.chapterName(n, c.title), number: n, date: c.published_at };
    }).filter(Boolean);
  },

  pages: function (slug, url) {
    var text = http.get(url).replace(/\\"/g, '"');
    var re = /"pageNumber":(\d+)/g, starts = [], m;
    while ((m = re.exec(text))) starts.push({ n: +m[1], at: re.lastIndex, from: m.index });
    var pages = {};
    starts.forEach(function (s, i) {
      var end = i + 1 < starts.length ? starts[i + 1].from : Math.min(text.length, s.at + 2000);
      var w = text.substring(s.at, end);
      if (w.indexOf('"isRedacted":true') >= 0 || w.indexOf('"isEncrypted":true') >= 0) return;
      var img = /"imageUrl":"(https?:\/\/[^"]+)"/.exec(w);
      if (img && pages[s.n] === undefined) pages[s.n] = img[1];
    });
    return Object.keys(pages).map(Number).sort(function (a, b) { return a - b; }).map(function (k) { return pages[k]; });
  },
};

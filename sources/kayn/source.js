// Kayn Scans (Next.js RSC chapters + /api/chapters/page-urls).
function page(slug) { return memo("page:" + slug, function () { return http.get(SRC.base + "/series/comic/" + slug); }); }
function resolve(src) {
  var m = /\/_next\/image\?url=([^&\s"']+)/.exec(src);
  if (m) { var p = decodeURIComponent(m[1]); return /^https?:/.test(p) ? p : SRC.base + "/" + p.replace(/^\/+/, ""); }
  return src.indexOf("//") === 0 ? "https:" + src : src.charAt(0) === "/" ? SRC.base + src : src;
}

source = {
  details: function (slug) {
    var d = html.parse(page(slug));
    var cover = null;
    d.select("img").some(function (img) {
      var s = img.attr("src") || img.attr("data-src");
      if (s.indexOf("/uploads/series/") >= 0 || s.indexOf("/uploads/api/") >= 0) { cover = resolve(s); return true; }
      return false;
    });
    var h1 = d.first("h1"), desc = d.first('meta[name="description"]');
    return { title: h1 && h1.text, cover: cover, description: desc ? desc.attr("content") : null };
  },

  chapters: function (slug) {
    var h = page(slug);
    var re = /\\"id\\":\\"([A-Za-z0-9_-]+)\\",\\"number\\":(\d+(?:\.\d+)?)/g, ms = [], m;
    while ((m = re.exec(h))) ms.push({ id: m[1], num: m[2], start: m.index, end: re.lastIndex });
    var seen = {}, out = [];
    ms.forEach(function (x, i) {
      if (seen[x.num]) return;
      seen[x.num] = 1;
      var stop = Math.min(h.length, i + 1 < ms.length ? ms[i + 1].start : x.end + 1500, x.end + 1500);
      var w = h.substring(x.end, stop);
      var lock = /\\"isLocked\\":(true|false)/.exec(w), coin = /\\"coinPrice\\":(\d+(?:\.\d+)?)/.exec(w);
      if ((lock && lock[1] === "true") || (coin && parseFloat(coin[1]) > 0)) return;
      var date = /\\"(?:publishedAt|createdAt)\\":\\"([^\\"]+)\\"/.exec(w);
      var url = SRC.base + "/series/comic/" + slug + "/chapter/" + x.num;
      cache.set("cid:" + url, x.id);
      out.push({ url: url, name: "Chapter " + x.num, number: parseFloat(x.num), date: date ? date[1] : null });
    });
    return out;
  },

  pages: function (slug, url) {
    var id = cache.get("cid:" + url);
    if (!id) { source.chapters(slug); id = cache.get("cid:" + url); }
    if (!id) throw new Error("Chapter not found");
    return (http.json(SRC.base + "/api/chapters/page-urls?chapterId=" + id).pages || []).map(function (p) {
      var u = p && p.imageUrl;
      if (!u) return null;
      u = u.charAt(0) === "/" ? SRC.base + u : u;
      return /^https?:/.test(u) ? u : null;
    }).filter(Boolean);
  },
};

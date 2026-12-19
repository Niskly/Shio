// Diva Scans (Next.js): search API → series page chapters (RSC payload) → reader imageUrl.
function findSeries(slug) {
  return memo("series:" + slug, function () {
    var term = slug.replace(/-/g, " ");
    var words = term.split(" ").filter(function (w) { return w.length > 1; });
    var longest = words.slice().sort(function (a, b) { return b.length - a.length; })[0] || "";
    var tries = [term, slug, words.slice(0, 3).join(" "), words.slice(-2).join(" "), longest];
    var done = {};
    for (var i = 0; i < tries.length; i++) {
      var t = tries[i];
      if (!t.trim() || done[t]) continue;
      done[t] = 1;
      var items = [];
      try { items = http.json(SRC.base + "/api/series?q=" + encodeURIComponent(t) + "&limit=20").data || []; } catch (e) { }
      for (var j = 0; j < items.length; j++) {
        var it = items[j];
        if (String(it.urlSlug || "").toLowerCase() === slug.toLowerCase() || String(it.slug || "").toLowerCase() === slug.toLowerCase()) return it;
      }
    }
    return false;
  });
}
function urlSlug(slug) { var s = findSeries(slug); return (s && s.urlSlug) || slug; }

source = {
  details: function (slug) {
    var s = findSeries(slug);
    if (!s) return null;
    var c = s.coverImage;
    return {
      title: s.title, cover: c ? (c.charAt(0) === "/" ? SRC.base + c : c) : null, status: util.cap(s.status),
      genres: (s.genres || []).map(function (g) { return (g && g.genre && g.genre.name) || (typeof g === "string" ? g : null); }).filter(Boolean),
      description: s.description,
    };
  },

  chapters: function (slug) {
    var us = urlSlug(slug);
    var h = http.get(SRC.base + "/series/comic/" + us);
    var idx = h.indexOf('\\"chapters\\":[{\\"id\\"');
    if (idx < 0) return [];
    var chunk = h.substring(idx, Math.min(h.length, idx + 400000));
    var re = /\\"id\\":\\"(c[a-z0-9]+)\\",\\"number\\":(\d+(?:\.\d+)?),\\"title\\":(?:null|\\"([^"]*)\\")[\s\S]*?\\"isLocked\\":(true|false)[\s\S]*?\\"publishedAt\\":\\"([^"]*)\\"/g;
    var seen = {}, out = [], m;
    while ((m = re.exec(chunk))) {
      if (seen[m[1]] || m[4] === "true") continue;
      seen[m[1]] = 1;
      var n = parseFloat(m[2]);
      if (isNaN(n)) continue;
      out.push({ url: SRC.base + "/series/comic/" + us + "/chapter/" + n, name: util.chapterName(n, (m[3] || "").replace(/\\$/, "")), number: n, date: m[5] });
    }
    return out;
  },

  pages: function (slug, url) {
    var h = http.get(url);
    function pick(re) {
      var out = [], seen = {}, m;
      while ((m = re.exec(h))) {
        var u = m[1], f = u.substring(u.lastIndexOf("/") + 1).toLowerCase();
        if (f.indexOf("s-") === 0 || seen[u]) continue;
        seen[u] = 1; out.push(u);
      }
      return out;
    }
    var a = pick(/\\"imageUrl\\":\\"(https:\/\/[^\\"]+)/g);
    return a.length ? a : pick(/"imageUrl"\s*:\s*"(https:\/\/[^"]+)"/g);
  },
};

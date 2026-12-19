// Lua Comic: series + chapters via api.luacomic.org, pages from the reader HTML.
var API = "https://api.luacomic.org";
var H = { referer: SRC.base + "/series", headers: { Origin: SRC.base } };

function row(slug) {
  return memo("row:" + slug, function () {
    function q(term) {
      return http.json(API + "/query?page=1&perPage=60&series_type=Comic&query_string=" + encodeURIComponent(term) +
        "&orderBy=created_at&adult=true&status=All&tags_ids=%5B%5D", H).data || [];
    }
    var find = function (list) { return list.filter(function (r) { return r.series_slug === slug; })[0]; };
    var r = find(q(slug.replace(/-/g, " "))) || find(q(slug));
    if (!r) throw new Error("Series not found on Lua Comic");
    return r;
  });
}

source = {
  details: function (slug) {
    var r = row(slug);
    var t = r.thumbnail ? (r.thumbnail.indexOf("//") === 0 ? "https:" + r.thumbnail : r.thumbnail) : null;
    return { title: r.title, cover: /^https?:/.test(t || "") ? t : null, status: r.status, description: util.strip(r.description) };
  },

  chapters: function (slug) {
    var sid = row(slug).id, out = [], page = 1, last = 1;
    while (page <= last && page <= 80) {
      var d = http.json(API + "/chapter/query?page=" + page + "&perPage=50&query=&order=desc&series_id=" + sid,
        { referer: SRC.base + "/series/" + slug, headers: { Origin: SRC.base } });
      last = (d.meta && d.meta.last_page) || 1;
      var batch = d.data || [];
      if (!batch.length) break;
      batch.forEach(function (c) {
        if ((c.price || 0) > 0 || !c.chapter_slug) return;
        var m = /chapter-([\d.]+)\s*$/i.exec(c.chapter_slug) || /chapter\s+([\d.]+)\s*$/i.exec(c.chapter_name || "");
        var n = m ? parseFloat(m[1]) : NaN;
        if (isNaN(n)) return;
        out.push({ url: SRC.base + "/series/" + slug + "/" + c.chapter_slug, name: util.chapterName(n, c.chapter_title), number: n, date: c.created_at });
      });
      page++;
    }
    return out;
  },

  pages: function (slug, url) {
    var d = html.parse(http.get(url, { referer: SRC.base + "/series/" + slug }), url);
    var imgs = d.select("main img");
    if (!imgs.length) imgs = d.select("img");
    var cands = [];
    imgs.forEach(function (img) {
      ["data-src", "data-lazy-src", "data-original", "data-url", "src"].forEach(function (a) { var v = img.attr(a); if (v.trim()) cands.push(v.trim()); });
      ["data-srcset", "srcset"].forEach(function (a) { var v = img.attr(a); if (v.trim()) cands.push(v.split(",")[0].trim().split(" ")[0]); });
    });
    var ext = /\.(jpg|jpeg|png|webp)(\.jpg)?(\?|$)/, frame = /\/(\d+)\.(webp|jpg|jpeg|png)(\.jpg)?(\?|$)/i;
    var seen = {}, out = [];
    cands.forEach(function (s) {
      if (s.indexOf("//") === 0) s = "https:" + s;
      else if (s.indexOf("/_next/image") === 0) s = decodeURIComponent((s.split("url=")[1] || "").split("&")[0]);
      else if (s.charAt(0) === "/") s = SRC.base + s;
      var l = s.toLowerCase();
      if (!/^https?:/.test(l) || !ext.test(l)) return;
      if (["logo", "favicon", "sprite", "avatar", "icon", "wetried_only"].some(function (k) { return l.indexOf(k) >= 0; })) return;
      if (l.indexOf("media.luacomic.org") < 0 || !(l.indexOf("/uploads/series/") >= 0 || /\/\d{2,3}\.(webp|jpg|jpeg|png)/.test(l))) return;
      if (!seen[s]) { seen[s] = 1; out.push(s); }
    });
    return out.sort(function (a, b) {
      var fa = frame.exec(a), fb = frame.exec(b);
      if (!fa !== !fb) return fa ? -1 : 1;
      return (fa ? +fa[1] : a.length) - (fb ? +fb[1] : b.length);
    });
  },
};

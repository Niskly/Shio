// MangaTaro / RoliaScan: same engine, different domain.
// taroSource({})
function taroSource(cfg) {
  function seriesUrl(slug) { return SRC.base + "/manga/" + slug + "/"; }
  function doc(slug) {
    var h = memo("page:" + slug, function () { return http.get(seriesUrl(slug)); });
    return html.parse(h, seriesUrl(slug));
  }
  function meta(d, p) { var m = d.first('meta[property="' + p + '"]'); return m ? m.attr("content").trim() || null : null; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  /** md5(ts + "mng_ch_" + UTC yyyyMMddHH)[:16] */
  function signature() {
    var ts = Math.floor(Date.now() / 1000);
    var d = new Date();
    var hour = d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + pad(d.getUTCHours());
    return { tok: util.md5(ts + "mng_ch_" + hour).substring(0, 16), ts: ts };
  }

  return {
    details: function (slug) {
      var d = doc(slug);
      var h = d.first("h1, h2");
      var title = (meta(d, "og:title") || (h && h.text) || "")
        .replace(/\s*\|\s*read\s+online.*$/i, "")
        .replace(/\s+at\s+\S+\s*$/i, "")
        .replace(/\s+(?:manhwa|manhua|manga|webtoon)\s*$/i, "").trim();
      var p = d.first("p[class*=description]");
      return {
        title: title || null,
        cover: meta(d, "og:image"),
        description: meta(d, "og:description") || (p && p.text) || null,
        genres: d.select('a[href*="/genre/"]').map(function (a) { return a.text; }).filter(Boolean),
      };
    },

    chapters: function (slug) {
      var d = doc(slug);
      var links = d.select("a[data-chapter-id]");
      if (links.length) {
        return links.map(function (a) {
          var cid = a.attr("data-chapter-id").trim();
          var url = a.abs("href");
          if (!cid || !url) return null;
          var vals = [a.attr("data-number"), a.attr("data-chapter"), a.attr("title"), a.text], n = null;
          for (var i = 0; i < vals.length && n == null; i++) n = util.num(vals[i]);
          if (n == null) return null;
          cache.set("cid:" + url, cid);
          return { url: url, name: util.chapterName(n, a.attr("title")), number: n };
        }).filter(Boolean);
      }
      var holder = d.first(".chapter-list[data-manga-id]") || d.first("[data-manga-id]");
      var mid = holder && holder.attr("data-manga-id").trim();
      if (!mid) return [];
      var sig = signature();
      var j = http.json(SRC.base + "/auth/manga-chapters?manga_id=" + mid + "&offset=0&limit=500&order=DESC&_t=" + sig.tok + "&_ts=" + sig.ts);
      if (j.success !== true) return [];
      return (j.chapters || []).map(function (c) {
        if (c.id == null || !c.url || c.chapter == null) return null;
        if (c.language && c.language !== "en") return null;
        var url = /^https?:/.test(c.url) ? c.url : SRC.base + "/" + String(c.url).replace(/^\/+/, "");
        var num = String(c.chapter);
        var n = parseFloat(num);
        if (isNaN(n)) n = util.num(num);
        if (n == null) return null;
        cache.set("cid:" + url, String(c.id));
        return { url: url, name: util.chapterName(num, c.title), number: n, date: c.date };
      }).filter(Boolean);
    },

    pages: function (slug, url) {
      var cid = cache.get("cid:" + url);
      if (!cid) { var m = /-(\d+)$/.exec(url.replace(/\/+$/, "")); cid = m && m[1]; }
      if (cid) {
        try {
          var body = http.get(SRC.base + "/auth/chapter-content?chapter_id=" + cid, { referer: url });
          var j = null;
          try { j = JSON.parse(body); } catch (e) { }
          var list = j && Array.isArray(j.images) ? j.images.filter(function (x) { return typeof x === "string"; }) : null;
          if (!list) {
            var hh = (j && j.html) || (/^\s*</.test(body) ? body : null);
            if (hh) list = html.parse(hh, url).select("img").map(function (i) { return i.attr("src") || i.attr("data-src"); }).filter(function (s) { return /^https?:/.test(s); });
          }
          if (list && list.length) return list;
        } catch (e) { }
      }
      var h = http.get(url, { referer: seriesUrl(slug) });
      var re = /(https:\/\/bx\d\.mangapeak\.me\/storage\/chapters\/[a-f0-9]+\/\d+[^"'\s]+\.(?:webp|jpg|jpeg|png))/gi, mm, seen = {}, peak = [];
      while ((mm = re.exec(h))) if (!seen[mm[1]]) { seen[mm[1]] = 1; peak.push(mm[1]); }
      if (peak.length) return peak;
      var d = html.parse(h, url);
      var boxes = ["#readerarea", "[data-reader]", ".reading-content", ".reader-area", ".chapter-content"], box = null;
      for (var i = 0; i < boxes.length && !box; i++) box = d.first(boxes[i]);
      var out = [], seen2 = {};
      (box || d).select("img").forEach(function (img) {
        var s = img.abs("data-src") || img.abs("data-original") || img.abs("src");
        if (!s) return;
        var l = s.toLowerCase();
        if (!/\.(jpg|jpeg|png|webp)(\?|$)/.test(l)) return;
        if (["group-avatars", "avatars/", "tarop.png", "logo", "banner"].some(function (k) { return l.indexOf(k) >= 0; })) return;
        if (!seen2[s]) { seen2[s] = 1; out.push(s); }
      });
      return out;
    },
  };
}

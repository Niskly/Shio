// WordPress comic sites: Thunder (MangaReader theme, ts_reader) and Rinko (ComicWorld theme).
// wpComicSource({ seriesPath: "comics", rinko: false })
function wpComicSource(cfg) {
  var host = SRC.base.replace(/^https?:\/\//, "").split("/")[0];
  function seriesUrl(slug) { return SRC.base + "/" + cfg.seriesPath + "/" + slug + "/"; }
  function doc(slug) {
    var h = memo("page:" + slug, function () { return http.get(seriesUrl(slug)); });
    return html.parse(h, seriesUrl(slug));
  }
  function meta(d, p) { var m = d.first('meta[property="' + p + '"]'); return m ? m.attr("content").trim() || null : null; }
  var IMG_EXT = /\.(jpg|jpeg|png|webp)(\?|$)/;
  function notAsset(u) { return ["logo", "favicon", "avatar", "icon", "sprite", "banner"].every(function (k) { return u.indexOf(k) < 0; }); }
  function pageOrder(u) { var m = /\/(\d+)[^\/]*\.(webp|jpg|jpeg|png)(\?|$)/i.exec(u); return m ? +m[1] : 999999; }

  return {
    search: function (q) {
      var url = SRC.base + "/?s=" + encodeURIComponent(q.trim()) + "&post_type=wp-manga";
      var d = html.parse(http.get(url), url);
      var re = new RegExp("^" + util.re(SRC.base) + "/" + util.re(cfg.seriesPath) + "/([a-z0-9][a-z0-9\\-]*)/?$");
      var out = {}, order = [];
      d.select("a[href]").forEach(function (a) {
        var m = re.exec(a.abs("href").split("?")[0].split("#")[0]);
        if (!m) return;
        var t = (a.attr("title").trim() || a.text).trim();
        if (!out[m[1]]) { out[m[1]] = { slug: m[1], title: t }; order.push(m[1]); }
        else if (!out[m[1]].title && t) out[m[1]].title = t;
      });
      return order.map(function (k) { return out[k]; }).filter(function (x) { return x.title; }).slice(0, 30);
    },

    details: function (slug) {
      var d = doc(slug);
      var img = d.first("img.wp-post-image, .series-thumb img, .thumb img");
      var cover = meta(d, "og:image") || (img && (img.abs("data-src") || img.abs("src"))) || null;
      var st = d.select(".status, [class*=status]").map(function (e) { return e.text; }).join(" ").toLowerCase();
      var h1 = d.first("h1");
      var desc = d.first(".description, .summary__content, .entry-content p, [itemprop=description]");
      return {
        title: (h1 && h1.text) || meta(d, "og:title"),
        cover: cover,
        status: st.indexOf("ongoing") >= 0 ? "Ongoing" : st.indexOf("complet") >= 0 ? "Completed" : st.indexOf("hiatus") >= 0 ? "Hiatus" : null,
        genres: d.select('a[href*="/genre/"], a[href*="/genres/"]').map(function (a) { return a.text; }).filter(Boolean),
        description: desc ? desc.text : null,
      };
    },

    chapters: function (slug) {
      var d = doc(slug);
      var numRe = /chapter-([\d.]+)\s*$/i;
      var out = [], seen = {};
      if (cfg.rinko) {
        var dates = {};
        d.select('script[type="application/ld+json"]').forEach(function (s) {
          var stack = [];
          try { stack.push(JSON.parse(s.data())); } catch (e) { }
          while (stack.length) {
            var n = stack.pop();
            if (Array.isArray(n)) { n.forEach(function (x) { stack.push(x); }); continue; }
            if (n && typeof n === "object") {
              if (n["@type"] === "Chapter" && n.url && n.datePublished) dates[String(n.url).replace(/\/+$/, "")] = n.datePublished;
              for (var k in n) if (n[k] && typeof n[k] === "object") stack.push(n[k]);
            }
          }
        });
        var locked = {};
        d.select("li.locked-chapter[data-permalink]").forEach(function (li) { locked[li.attr("data-permalink").replace(/\/+$/, "")] = 1; });
        d.select('a[href*="/chapter/"]').forEach(function (a) {
          var url = a.abs("href").replace(/\/+$/, "");
          var cs = url.substring(url.lastIndexOf("/") + 1);
          if (cs.indexOf(slug) < 0 || locked[url] || seen[cs]) return;
          seen[cs] = 1;
          var m = numRe.exec(cs) || /chapter\s+([\d.]+)/i.exec(a.text);
          var n = m ? parseFloat(m[1]) : NaN;
          if (isNaN(n)) return;
          out.push({ url: url + "/", name: "Chapter " + n, number: n, date: dates[url] || null });
        });
      } else {
        var lockedNums = {}, dates2 = {};
        d.select("li[data-num]").forEach(function (li) {
          var num = li.attr("data-num").trim();
          var cd = li.first(".chapterdate");
          if (cd && dates2[num] === undefined) dates2[num] = cd.text;
          var a = li.first("a");
          if (a && !a.attr("href") && a.attr("data-bs-target").indexOf("lockedChapterModal") >= 0) lockedNums[num] = 1;
        });
        d.select("a[href]").forEach(function (a) {
          var url = a.abs("href");
          if (url.toLowerCase().indexOf("-chapter-") < 0 || url.indexOf(host) < 0) return;
          var t = url.replace(/\/+$/, "");
          var cs = t.substring(t.lastIndexOf("/") + 1);
          if (cs.toLowerCase().indexOf(slug.toLowerCase()) !== 0 || seen[cs]) return;
          seen[cs] = 1;
          var m = numRe.exec(cs) || /chapter\s+([\d.]+)/i.exec(a.text);
          if (!m || lockedNums[m[1]]) return;
          var n = parseFloat(m[1]);
          if (isNaN(n)) return;
          out.push({ url: url, name: "Chapter " + m[1], number: n, date: dates2[m[1]] || null });
        });
      }
      return out;
    },

    pages: function (slug, url) {
      var h = http.get(url, { referer: seriesUrl(slug) });
      if (!cfg.rinko) {
        var m = /ts_reader\.run\((\{[\s\S]+?\})\s*\);/.exec(h);
        if (m) {
          try {
            var srcs = JSON.parse(m[1]).sources || [];
            for (var i = 0; i < srcs.length; i++) {
              var imgs = (srcs[i].images || []).filter(function (u) { return /^https?:/.test(u); });
              if (imgs.length) return imgs;
            }
          } catch (e) { }
        }
        var re = /"images"\s*:\s*\[([^\]]+)\]/g, b;
        while ((b = re.exec(h))) {
          var urls = [], r2 = /"(https?:[^"]+\.(?:webp|jpg|jpeg|png))"/g, u;
          while ((u = r2.exec(b[1]))) urls.push(u[1].replace(/\\\//g, "/"));
          if (urls.length) return urls;
        }
        return [];
      }
      var d = html.parse(h, url);
      // ComicWorld theme: #cwPages = base64(key[16] + XOR(json, key))
      var cw = d.first("#cwPages");
      if (cw) {
        try {
          var hex = util.b64hex(cw.data().trim() || cw.text);
          var key = [], outHex = "";
          for (var k = 0; k < 16; k++) key.push(parseInt(hex.substr(k * 2, 2), 16));
          for (var j = 16; j * 2 < hex.length; j++) {
            var v = parseInt(hex.substr(j * 2, 2), 16) ^ key[(j - 16) % 16];
            outHex += (v < 16 ? "0" : "") + v.toString(16);
          }
          var list = JSON.parse(util.hexUtf8(outHex)).filter(function (x) { return /^https?:/.test(x); });
          if (list.length) return list;
        } catch (e) { }
      }
      var seen = {}, out = [];
      d.select("img").forEach(function (img) {
        var attrs = ["data-src", "data-lazy-src", "data-original", "src"], s = null;
        for (var i = 0; i < attrs.length && !s; i++) { var x = img.abs(attrs[i]); if (/^https?:/.test(x)) s = x; }
        if (!s) return;
        var l = s.toLowerCase();
        if (IMG_EXT.test(l) && notAsset(l) && (l.indexOf("/wp-content/uploads/comics/") >= 0 || l.indexOf("rinkocomics.com") >= 0) && !seen[s]) { seen[s] = 1; out.push(s); }
      });
      return out.sort(function (a, b) { return pageOrder(a) - pageOrder(b); });
    },
  };
}

// Vortex / Nyx / Hive: one platform with an API on api.<site>.
// vortexSource({ api: "https://api.vortexscans.org", paged: false })
function vortexSource(cfg) {
  function canon(s) { return String(s || "").toLowerCase().trim().replace(/-[a-z0-9]{8}$/, ""); }

  function post(slug) {
    return memo("post:" + slug, function () {
      // some sites (Hive) only match one word, so try a few search terms
      var words = canon(slug).split("-").filter(Boolean);
      var longest = words.slice().sort(function (a, b) { return b.length - a.length; });
      var terms = [words.slice(0, 4).join(" "), longest[0], longest[1]].filter(Boolean);
      var tried = {};
      for (var i = 0; i < terms.length; i++) {
        if (tried[terms[i]]) continue;
        tried[terms[i]] = 1;
        var list = http.json(cfg.api + "/api/query?searchTerm=" + encodeURIComponent(terms[i]) + "&perPage=48").posts || [];
        var p = list.filter(function (x) { return String(x.slug || "").toLowerCase() === slug.toLowerCase(); })[0]
          || list.filter(function (x) { return canon(x.slug) === canon(slug); })[0];
        if (p) return p;
      }
      throw new Error("Series not found on " + SRC.name);
    });
  }

  return {
    details: function (slug) {
      var p = post(slug);
      return {
        title: p.postTitle,
        cover: p.featuredImage,
        status: util.cap(p.seriesStatus),
        genres: (p.genres || []).map(function (g) { return (g && g.name) || g; }),
        description: util.strip(p.postContent),
      };
    },

    chapters: function (slug) {
      var p = post(slug);
      var ps = p.slug || slug;
      var raw = [];
      if (cfg.paged) {
        var seen = {}, skip = 0;
        while (skip < 5000) {
          var d = http.json(cfg.api + "/api/chapters?postId=" + p.id + "&skip=" + skip + "&take=100");
          var batch = (d.post && d.post.chapters) || [];
          var before = raw.length;
          batch.forEach(function (c) { if (!seen[c.id]) { seen[c.id] = 1; raw.push(c); } });
          var total = d.totalChapterCount;
          if (raw.length === before || (total != null && raw.length >= total)) break;
          skip += 100;
        }
      } else {
        raw = (http.json(cfg.api + "/api/chapters?postId=" + p.id).post || {}).chapters || [];
      }
      return raw.map(function (c) {
        if (c.isLocked === true || c.isAccessible === false || !c.slug) return null;
        var n = c.number != null ? Number(c.number) : util.num(c.slug);
        if (n == null || isNaN(n)) return null;
        return { url: SRC.base + "/series/" + ps + "/" + c.slug, name: util.chapterName(n, c.title), number: n, date: c.createdAt };
      }).filter(Boolean);
    },

    pages: function (slug, url) {
      var parts = url.split("/series/")[1].split("/");
      try {
        var d = http.json(cfg.api + "/api/chapter?mangaslug=" + parts[0] + "&chapterslug=" + (parts[1] || ""));
        var list = ((d.chapter && d.chapter.images) || [])
          .filter(function (i) { return i && i.url; })
          .sort(function (a, b) { return (a.order || 0) - (b.order || 0); })
          .map(function (i) { return i.url; });
        if (list.length) return list;
      } catch (e) { }
      // Nyx (Dec 2026): the API says "Open this chapter on the website"; the page has the images
      var h = http.get(url, { referer: SRC.base + "/series/" + parts[0] });
      var re = /https?:\/\/[^"'\\\s]+\/upload\/series\/[^"'\\\s]+?\.(?:webp|jpg|jpeg|png|avif)/g, m, seen = {}, out = [];
      while ((m = re.exec(h))) if (!seen[m[0]]) { seen[m[0]] = 1; out.push(m[0]); }
      var num = function (u) { var x = /\/page-(\d+)/.exec(u); return x ? +x[1] : 1e9; };
      return out.map(function (u, i) { return [num(u), i, u]; })
        .sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; })
        .map(function (x) { return x[2]; });
    },
  };
}

// WordPress manga themes (Madara / MangaReader / Themesia).
// wpSource({ seriesPath: "manga", chapterSelectors?: [...], readerSelectors?: [...], search?: false })
function wpSource(cfg) {
  var chSel = cfg.chapterSelectors || ["li.wp-manga-chapter", "div#chapterlist li", "div#chapter-chap li", "ul.main.version-chap li"];
  var rdSel = cfg.readerSelectors || [
    "#readerarea img", "div.reading-content img", "div#chapter-images img", "div.page-break img",
    "div.read-content img", "div.container-chapter-reader img",
  ];
  function seriesUrl(slug) { return SRC.base + "/" + cfg.seriesPath + "/" + slug + "/"; }
  function page(slug) { return memo("page:" + slug, function () { return http.get(seriesUrl(slug)); }); }

  function firstText(doc, sels) {
    for (var i = 0; i < sels.length; i++) {
      var el = doc.first(sels[i]);
      var t = el && util.strip(el.html());
      if (t) return t;
    }
    return null;
  }
  function cover(doc) {
    var img = doc.first(".summary_image img, .thumb img, .img-responsive");
    if (!img) return null;
    var a = img.attr("data-src") ? "data-src" : img.attr("data-lazy-src") ? "data-lazy-src" : "src";
    return img.abs(a) || null;
  }
  function person(doc, labels) {
    var rows = doc.select(".post-content_item");
    for (var i = 0; i < rows.length; i++) {
      var h = rows[i].first(".summary-heading");
      if (!h) continue;
      var l = h.text.toLowerCase();
      if (labels.some(function (x) { return l.indexOf(x) >= 0; })) {
        var v = rows[i].first(".summary-content");
        if (v && v.text) return v.text;
      }
    }
    return null;
  }
  function status(doc) {
    var t = doc.select(".post-status .summary-content, .imptdt i, .manga-details span").map(function (e) { return e.text; }).join(" ").toLowerCase();
    return t.indexOf("ongoing") >= 0 ? "Ongoing" : t.indexOf("complete") >= 0 ? "Completed" : t.indexOf("hiatus") >= 0 ? "Hiatus" : null;
  }
  function chapterNumber(url, title) {
    var m = /chapter[-_]([0-9]+(?:[.-][0-9]+)?)/i.exec(url);
    if (m) { var n = parseFloat(m[1].replace("-", ".")); if (!isNaN(n)) return n; }
    var t = util.num(title);
    return t == null ? 0 : t;
  }
  function collect(doc) {
    var out = [];
    for (var s = 0; s < chSel.length && !out.length; s++) {
      doc.select(chSel[s]).forEach(function (node) {
        // paid chapters: Madara "premium-block" rows, MangaReader coin price (.text-gold)
        if (/premium|locked/i.test(node.attr("class")) || node.first(".text-gold, .premium-block, .chapter-locked, .locked-chapter")) return;
        var link = node.first("a[href]");
        var href = link && link.abs("href");
        if (!href) return;
        var num = node.first(".chapternum");
        var title = ((num && num.text) || link.text).trim();
        var date = node.first(".chapter-release-date, .chapter-release-time, .chapterdate, .chapter-time, .chapter-release > span");
        out.push({ url: href, name: title || "Chapter", number: chapterNumber(href, title), date: (date && date.text) || null });
      });
    }
    return out;
  }
  function ajax(doc, pageUrl) {
    var holder = doc.first("#manga-chapters-holder, #chapterlist");
    if (!holder) return null;
    var postId = holder.attr("data-id") || holder.attr("data-post-id");
    if (!postId) return null;
    var hdr = { referer: pageUrl, headers: { "X-Requested-With": "XMLHttpRequest", Origin: SRC.base } };
    try {
      var h = http.post(pageUrl + "ajax/chapters/", {}, hdr);
      if (h.length > 100) return html.parse(h, SRC.base + "/");
    } catch (e) { }
    var actions = ["manga_get_chapters", "wp_manga_load_more_chapter"];
    for (var i = 0; i < actions.length; i++) {
      try {
        var r = http.post(SRC.base + "/wp-admin/admin-ajax.php", { action: actions[i], manga: postId }, hdr);
        if (r.trim() && r !== "0") return html.parse(r, SRC.base + "/");
      } catch (e) { }
    }
    return null;
  }
  function imageUrl(img) {
    var attrs = ["data-src", "data-lazy-src", "data-cfsrc", "src"];
    for (var i = 0; i < attrs.length; i++) {
      var v = img.attr(attrs[i]).trim();
      if (!v || v.indexOf("data:") === 0 || v.indexOf("placeholder") >= 0 || /new\.gif$/.test(v)) continue;
      var abs = img.abs(attrs[i]);
      if (abs) return abs;
    }
    return null;
  }

  var src = {
    details: function (slug) {
      var doc = html.parse(page(slug), seriesUrl(slug));
      var h1 = doc.first("h1.entry-title, .post-title h1, h1.manga-name, h1");
      return {
        title: h1 && h1.text,
        cover: cover(doc),
        description: firstText(doc, [".summary__content", ".description-summary p", ".description p", ".entry-content[itemprop=description]", ".summary p"]),
        genres: doc.select(".genres-content a, .genres a, .mgen a, .seriestugenre a").map(function (a) { return a.text; }).filter(Boolean),
        status: status(doc),
        author: person(doc, ["author", "writer"]),
      };
    },

    chapters: function (slug) {
      var url = seriesUrl(slug);
      var doc = html.parse(page(slug), url);
      var rows = collect(doc);
      if (!rows.length) { var more = ajax(doc, url); if (more) rows = collect(more); }
      return rows;
    },

    pages: function (slug, url) {
      var h = http.get(url, { referer: seriesUrl(slug) });
      var doc = html.parse(h, url);
      for (var i = 0; i < rdSel.length; i++) {
        var seen = {}, urls = [];
        doc.select(rdSel[i]).forEach(function (img) { var u = imageUrl(img); if (u && !seen[u]) { seen[u] = 1; urls.push(u); } });
        if (urls.length) return urls;
      }
      // Themesia keeps pages in a ts_reader.run({...}) blob
      var m = /"images"\s*:\s*(\[[^\]]*\])/.exec(h);
      if (m) {
        try {
          var list = JSON.parse(m[1]).map(function (u) { return String(u).replace(/\\\//g, "/"); }).filter(Boolean);
          if (list.length) return list;
        } catch (e) { }
      }
      throw new Error("No pages found");
    },
  };

  if (cfg.search !== false) {
    src.search = function (q) {
      var url = SRC.base + "/?s=" + encodeURIComponent(q.trim()) + "&post_type=wp-manga";
      var doc = html.parse(http.get(url), url);
      var re = new RegExp("^" + util.re(SRC.base) + "/" + util.re(cfg.seriesPath) + "/([a-z0-9][a-z0-9\\-]*)/?$");
      var out = {}, order = [];
      doc.select("a[href]").forEach(function (a) {
        var m = re.exec(a.abs("href").split("?")[0].split("#")[0]);
        if (!m) return;
        var t = (a.attr("title").trim() || a.text).trim();
        if (!out[m[1]]) { out[m[1]] = { slug: m[1], title: t }; order.push(m[1]); }
        else if (!out[m[1]].title && t) out[m[1]].title = t;
      });
      return order.map(function (k) { return out[k]; }).filter(function (x) { return x.title; }).slice(0, 30);
    };
  }
  return src;
}

// ToonTop (Next.js pages router, __NEXT_DATA__) + api.toontop.io for the full chapter list.
var API = "https://api.toontop.io";
var H = { headers: { Origin: SRC.base } };
function nextData(h) {
  var m = /<script\s+id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/.exec(h);
  if (!m) throw new Error("Page data not found");
  return JSON.parse(m[1]);
}
function load(slug) {
  return memo("manga:" + slug, function () {
    var d = nextData(http.get(SRC.base + "/" + slug));
    var m = d.props && d.props.pageProps && d.props.pageProps.initialManga;
    if (!m) throw new Error("Not found");
    return m;
  });
}

source = {
  details: function (slug) {
    var m = load(slug);
    return {
      title: m.name, cover: m.cover, status: m.status, description: m.summary,
      genres: (m.genres || []).map(function (g) { return g && g.name; }).filter(Boolean),
    };
  },

  chapters: function (slug) {
    var m = load(slug), list = null;
    if (m.id) { try { list = ((http.json(API + "/titles/" + m.id + "/chapters", H).data || {}).chapters) || null; } catch (e) { } }
    if (!list || !list.length) list = m.chapters || [];
    return list.map(function (c) {
      if (!c || !c.slug) return null;
      var name = c.name || c.slug;
      // "number" is a running index that counts extras, so the real number comes from the slug / name first
      var s = /chapter[-_]([0-9]+(?:[.-][0-9]+)?)/i.exec(c.slug);
      var n = s ? parseFloat(s[1].replace("-", ".")) : util.num(name);
      if (n == null && c.number != null) n = Number(c.number);
      if (n == null || isNaN(n)) return null;
      var url = SRC.base + "/" + slug + "/" + c.slug;
      if (c.id) cache.set("cid:" + url, String(c.id));
      return { url: url, name: name, number: n, date: c.updated_at || c.updatedAt || c.date };
    }).filter(Boolean);
  },

  pages: function (slug, url) {
    // the chapter page has every image; the API's /images only returns the first few
    try {
      var ic = nextData(http.get(url)).props.pageProps.initialChapter || {};
      var pick = function (arr) { return (arr || []).map(function (x) { return typeof x === "string" ? x : x && x.url; }).filter(Boolean); };
      var list = pick(ic.images);
      if (!list.length) list = pick(ic.pages);
      if (list.length) return list;
    } catch (e) { }
    var m = load(slug);
    var cid = cache.get("cid:" + url);
    if (!cid) { try { source.chapters(slug); } catch (e) { } cid = cache.get("cid:" + url); }
    if (!m.id || !cid) return [];
    return (((http.json(API + "/titles/" + m.id + "/chapters/" + cid + "/images", H).data || {}).images) || [])
      .map(function (x) { return typeof x === "string" ? x : x && x.url; }).filter(Boolean);
  },
};

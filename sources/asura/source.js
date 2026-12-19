// Asura Scans via api.asurascans.com (no Cloudflare check there).
var API = "https://api.asurascans.com/api";
// list slugs can end in a random hash (-7ba78ec7); the API wants the plain slug
function clean(slug) { return slug.replace(/-[a-f0-9]{8}$/, ""); }

source = {
  details: function (slug) {
    var d = (http.json(API + "/series/" + clean(slug)) || {}).series;
    if (!d) return null;
    var c = d.cover;
    return {
      title: d.title,
      cover: c ? (/^https?:/.test(c) ? c : "https://cdn.asurascans.com" + c) : null,
      description: d.description,
      genres: (d.genres || []).filter(function (g) { return typeof g === "string"; }),
    };
  },

  chapters: function (slug) {
    var s = clean(slug), all = [], offset = 0;
    while (offset < 10000) {
      var batch = (http.json(API + "/series/" + s + "/chapters?format=COMIC&offset=" + offset + "&limit=100&order=ASC") || {}).data || [];
      all = all.concat(batch);
      if (batch.length < 100) break;
      offset += 100;
    }
    var now = Date.now();
    return all.map(function (c) {
      if (c.number == null || !c.slug) return null;
      if (c.is_premium === true) {
        var early = c.early_access_until ? Date.parse(c.early_access_until) : NaN;
        if (isNaN(early) || early > now) return null;
      }
      var n = Number(c.number);
      return { url: SRC.base + "/series/" + s + "/" + c.slug, name: "Chapter " + n, number: n, date: c.published_at };
    }).filter(Boolean);
  },

  pages: function (slug, url) {
    var ch = url.substring(url.lastIndexOf("/") + 1);
    var d = (http.json(API + "/series/" + clean(slug) + "/chapters/" + ch) || {}).data;
    if (!d || d.is_locked === true) return [];
    return ((d.chapter && d.chapter.pages) || []).map(function (p) { return p && p.url; }).filter(Boolean);
  },
};

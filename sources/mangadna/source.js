// MangaDNA's search page has no results in the HTML, so it stays list-only
source = wpSource({
  seriesPath: "manga",
  search: false,
  chapterSelectors: ["ul.row-content-chapter li", "li.a-h", "li.wp-manga-chapter"],
});

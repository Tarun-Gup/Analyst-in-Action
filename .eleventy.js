const fs = require("fs");
const path = require("path");

/* Read width/height from a PNG or JPEG header so <img> tags can reserve their
   space before the image loads (stops text jumping when images lazy-load).
   Returns null for anything it cannot read. */
const dimsCache = new Map();
function imageDims(src) {
  if (!src || typeof src !== "string" || !src.startsWith("/assets/")) return null;
  if (dimsCache.has(src)) return dimsCache.get(src);
  let dims = null;
  try {
    const file = path.join(__dirname, decodeURI(src.split(/[?#]/)[0]));
    const b = fs.readFileSync(file);
    if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) {
      dims = { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
    } else if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i + 9 < b.length) {
        if (b[i] !== 0xff) { i++; continue; }
        const marker = b[i + 1];
        const len = b.readUInt16BE(i + 2);
        // SOF0-SOF15, except DHT (C4), JPG (C8) and DAC (CC)
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
          dims = { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
          break;
        }
        i += 2 + len;
      }
    }
  } catch (e) {
    dims = null;
  }
  dimsCache.set(src, dims);
  return dims;
}

module.exports = function (eleventyConfig) {

  eleventyConfig.addFilter("imageDims", imageDims);

  // JSON for <script type="application/ld+json">: escape "<" so text such as
  // "</script>" in a title can never end the script tag early.
  eleventyConfig.addFilter("jsonLd", (value) =>
    JSON.stringify(value).replace(/</g, "\\u003c")
  );

  /* ============================= */
  /* TOPIC TAGS + NORMALISATION */
  /* ============================= */

  // Tags that get their own /tags/<tag>/ page.
  const topicTags = [
    "dax",
    "powerbi",
    "data-modeling",
    "performance",
    "tools",
    "architecture",
    "deployment",
    "fabric",
    "capacity",
    "best-practices",
    "ai"
  ];

  // "Power BI", "power-bi", "powerbi" and "POWERBI" all resolve to "powerbi".
  const tagKey = (tag) => String(tag).toLowerCase().replace(/[^a-z0-9]/g, "");
  const canonicalTags = {};
  topicTags.forEach((tag) => {
    canonicalTags[tagKey(tag)] = tag;
  });
  const normalizeTag = (tag) => canonicalTags[tagKey(tag)] || tag;

  // Normalised, de-duplicated tag list without Eleventy's internal tags.
  const normalizeTags = (tags) => {
    const list = Array.isArray(tags) ? tags : (tags ? [tags] : []);
    const out = [];
    list.forEach((tag) => {
      if (tag === "posts" || tag === "all" || tag === "nav") return;
      const normalized = normalizeTag(tag);
      if (!out.includes(normalized)) out.push(normalized);
    });
    return out;
  };

  eleventyConfig.addFilter("normalizeTag", normalizeTag);
  eleventyConfig.addFilter("normalizedTags", normalizeTags);

  /* ============================= */
  /* IGNORE UNUSED FOLDERS */
  /* ============================= */

  eleventyConfig.ignores.add("_pages_disabled/**");
  // Working files that should never become pages
  eleventyConfig.ignores.add("posts/TEMPLATE.html");
  eleventyConfig.ignores.add("README.md");

  /* ============================= */
  /* PASSTHROUGH COPY (STATIC FILES) */
  /* ============================= */

  /* ============================= */
  /* LAZY-LOAD IMAGES IN POST BODIES */
  /* ============================= */

  eleventyConfig.amendLibrary("md", (md) => {
    const defaultImage = md.renderer.rules.image;
    md.renderer.rules.image = (tokens, idx, options, env, self) => {
      tokens[idx].attrSet("loading", "lazy");
      tokens[idx].attrSet("decoding", "async");
      const dims = imageDims(tokens[idx].attrGet("src"));
      if (dims) {
        tokens[idx].attrSet("width", String(dims.width));
        tokens[idx].attrSet("height", String(dims.height));
      }
      return defaultImage(tokens, idx, options, env, self);
    };
  });

  eleventyConfig.addPassthroughCopy("style.css");
  eleventyConfig.addPassthroughCopy("post-reading.css");
  eleventyConfig.addPassthroughCopy("page-pro.css");
  eleventyConfig.addPassthroughCopy("scroll-hint.js");
  eleventyConfig.addPassthroughCopy("site-nav.css");
  eleventyConfig.addPassthroughCopy("robots.txt");
  eleventyConfig.addPassthroughCopy("ads.txt");
  eleventyConfig.addPassthroughCopy("_redirects");
  eleventyConfig.addPassthroughCopy("assets");

  /* ============================= */
  /* DATE FILTER (19 Feb 2026) */
  /* ============================= */

  eleventyConfig.addFilter("readableDate", function(dateObj) {
    if (!dateObj) return "";

    const d = (dateObj instanceof Date) ? dateObj : new Date(dateObj);
    if (isNaN(d.getTime())) return "";

    const day = String(d.getDate()).padStart(2, "0");
    const month = d.toLocaleString("en-GB", { month: "short" });
    const year = d.getFullYear();

    return `${day} ${month} ${year}`;
  });

  /* ============================= */
  /* MAIN POSTS COLLECTION (Newest First) */
  /* ============================= */

  eleventyConfig.addCollection("posts", function(collectionApi) {
    return collectionApi
      .getFilteredByGlob("./posts/*.md")
      .slice()
      .sort((a, b) => b.date - a.date);
  });

  /* ============================= */
  /* HELPER: SORT BY DATE DESC */
  /* ============================= */

  function sortByDateDesc(items) {
    return items
      .slice()
      .sort((a, b) => b.date - a.date);
  }

  /* ============================= */
  /* TAG-BASED COLLECTIONS */
  /* ============================= */

  eleventyConfig.addCollection("dax", (api) =>
    sortByDateDesc(api.getFilteredByTag("dax"))
  );

  eleventyConfig.addCollection("powerbi", (api) =>
    sortByDateDesc(api.getFilteredByTag("powerbi"))
  );

  eleventyConfig.addCollection("dataModeling", (api) =>
    sortByDateDesc(api.getFilteredByTag("data-modeling"))
  );

  eleventyConfig.addCollection("performance", (api) =>
    sortByDateDesc(api.getFilteredByTag("performance"))
  );

  eleventyConfig.addCollection("tools", (api) =>
    sortByDateDesc(api.getFilteredByTag("tools"))
  );

  eleventyConfig.addCollection("architecture", (api) =>
    sortByDateDesc(api.getFilteredByTag("architecture"))
  );

  eleventyConfig.addCollection("deployment", (api) =>
    sortByDateDesc(api.getFilteredByTag("deployment"))
  );

  eleventyConfig.addCollection("fabric", (api) =>
    sortByDateDesc(api.getFilteredByTag("fabric"))
  );

  eleventyConfig.addCollection("capacity", (api) =>
    sortByDateDesc(api.getFilteredByTag("capacity"))
  );

  eleventyConfig.addCollection("bestPractices", (api) =>
    sortByDateDesc(api.getFilteredByTag("best-practices"))
  );

  /* ============================= */
  /* ALLOWED TOPIC TAGS */
  /* ============================= */

  // One collection per topic tag, keyed "topic-<tag>". Matching is done on
  // normalised tags, so posts tagged "Power BI" or "DAX" are included, and
  // hyphenated tags such as data-modeling and best-practices work too.
  topicTags.forEach((tag) => {
    eleventyConfig.addCollection("topic-" + tag, (api) =>
      sortByDateDesc(
        api
          .getFilteredByGlob("./posts/*.md")
          .filter((post) => normalizeTags(post.data.tags).includes(tag))
      )
    );
  });

  eleventyConfig.addGlobalData("topicTags", topicTags);

  // URLs of every page with noindex: true, so the sitemap can skip them.
  eleventyConfig.addCollection("noindexUrls", (api) =>
    api.getAll().filter((item) => item.data.noindex).map((item) => item.url)
  );

  /* ============================= */
  /* TAG LABEL HELPER */
  /* ============================= */

  eleventyConfig.addFilter("tagLabel", function(tag) {
  const labels = {
    "dax": "DAX",
    "powerbi": "Power BI",
    "data-modeling": "Data Modeling",
    "performance": "Performance",
    "tools": "Tools",
    "architecture": "Architecture",
    "deployment": "Deployment",
    "fabric": "Fabric",
    "capacity": "Capacity",
    "best-practices": "Best Practices",
    "ai": "AI" 
  };

  return labels[tag] || tag;
});

return {
  dir: {
    input: ".",
    includes: "_includes",
    output: "_site"
  }
};
};














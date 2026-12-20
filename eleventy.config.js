export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/favicon.svg": "favicon.svg" });

  eleventyConfig.addFilter("niceDate", (value) =>
    new Date(value).toLocaleDateString("en-US", {
      month: "short", day: "numeric", year: "numeric", timeZone: "America/Los_Angeles",
    })
  );
  eleventyConfig.addFilter("isoDate", (value) => new Date(value).toISOString().slice(0, 10));
  eleventyConfig.addFilter("byVerb", (items, verb) => items.filter((i) => i.verb === verb));
  eleventyConfig.addFilter("featured", (items) => items.filter((i) => i.featured));
  eleventyConfig.addFilter("limit", (items, n) => items.slice(0, n));
  eleventyConfig.addFilter("json", (value) => JSON.stringify(value));

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}

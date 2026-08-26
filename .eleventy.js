module.exports = function(eleventyConfig) {
  // Passthrough copy for assets, css, and js
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("css");
  eleventyConfig.addPassthroughCopy("js");

  // Filter for currency formatting in KES
  eleventyConfig.addFilter("currency", function(val) {
    return "KES " + Number(val).toLocaleString();
  });

  return {
    dir: {
      input: ".",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    templateFormats: ["html", "njk", "md"],
    htmlTemplateEngine: false,
    markdownTemplateEngine: false
  };
};


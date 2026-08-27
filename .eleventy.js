module.exports = function(eleventyConfig) {
  // Passthrough copy for assets, css, and js
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("css");
  eleventyConfig.addPassthroughCopy("js");

  // Passthrough copy for raw HTML pages to prevent SPA fallback issues
  eleventyConfig.addPassthroughCopy("cart.html");
  eleventyConfig.addPassthroughCopy("checkout.html");
  eleventyConfig.addPassthroughCopy("about.html");
  eleventyConfig.addPassthroughCopy("contact.html");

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


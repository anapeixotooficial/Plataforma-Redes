export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy('src/assets');

  eleventyConfig.addCollection('modules', (collectionApi) => {
    return collectionApi
      .getFilteredByGlob('src/modules/*/index.md')
      .sort((a, b) => (a.data.order || 999) - (b.data.order || 999));
  });

  return {
    dir: {
      input: 'src',
      includes: '_includes',
      output: '_site',
    },
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk',
    pathPrefix: process.env.ELEVENTY_PATH_PREFIX || '/',
  };
}

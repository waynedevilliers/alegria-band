// Tailwind v4 wraps all styles in CSS cascade layers (@layer), which browsers
// before Chrome 99 / Safari 15.4 / Firefox 97 ignore entirely, leaving the page
// unstyled. postcss-cascade-layers rewrites the layers into plain rules with
// the same cascade order, so those browsers get the styles too.
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
    '@csstools/postcss-cascade-layers': {},
  },
};

export default config;

module.exports = ({ env }) => ({
  plugins: {
    "tailwindcss/nesting": {},
    tailwindcss: {},
    autoprefixer: {},
    cssnano:
      env === "production"
        ? {
            options: { discardComments: { removeAll: true } },
          }
        : false,
  },
});

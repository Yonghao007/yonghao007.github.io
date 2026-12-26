// GitHub Pages' setup step recognizes this filename and preserves directory exports.
/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  devIndicators: false,
  output: "export",
};

module.exports = nextConfig;

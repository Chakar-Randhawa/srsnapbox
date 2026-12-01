/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true },
  webpack: (config) => {
    // pdfjs-dist optionally requires "canvas" in Node; we only run it in the browser.
    config.resolve.alias.canvas = false;
    return config;
  },
};
export default nextConfig;

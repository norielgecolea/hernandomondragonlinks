import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages
  output: "export",
  // next/image requires this for static hosting
  images: {
    unoptimized: true,
  },
  // Custom domain is served from `/`.
  // Do not set basePath to the repo name or CSS/JS will 404.
};

export default nextConfig;

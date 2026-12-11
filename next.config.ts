import type { NextConfig } from "next";

// Static export for GitHub Pages (https://bhavanaks249.github.io/sayrinx/), built by .github/workflows/pages.yml.
// The repo's Pages site lives under /sayrinx, so every route and asset gets that prefix in production.
const basePath = process.env.NODE_ENV === "production" ? "/sayrinx" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true, // each route is a folder with index.html, which Pages serves directly
  images: { unoptimized: true }, // no image server on Pages
  // cacheComponents and partialPrefetching are off: a static export doesn't support them, and every page is static anyway.
  devIndicators: { position: "bottom-right" }, // bottom left holds the display settings (components/Prefs.tsx)
};

export default nextConfig;

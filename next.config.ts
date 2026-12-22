import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Keeps the footer copyright year current with each build.
  env: { COPYRIGHT_YEAR: String(new Date().getFullYear()) },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

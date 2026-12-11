import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` emits the deployable site into `out/`.
  output: "export",
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Статический экспорт — как в familyplans, budget и avtoservice:
  // готовый сайт можно выложить на любой хостинг.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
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

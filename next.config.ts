import type { NextConfig } from "next";

// Site 100 % statique : `npm run build` produit le dossier `out/`,
// à déposer tel quel sur n'importe quel hébergement (OVH mutualisé, Netlify...).
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/le-barbiyo",
  trailingSlash: true,
  images: { unoptimized: true },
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

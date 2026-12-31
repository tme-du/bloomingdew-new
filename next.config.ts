import type { NextConfig } from "next";
import products from "./src/data/products.json";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/bag", destination: "/cart", permanent: false },
      ...products.map((product) => ({
        source: `/products/${product.id}`,
        destination: `/products/${product.slug}`,
        permanent: true,
      })),
    ];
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

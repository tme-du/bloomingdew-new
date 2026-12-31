import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { getAllProducts } from "@/lib/catalog";
import { productPath } from "@/lib/product-path";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/shop",
    "/shop?category=zaria-bubu",
    "/shop?category=sade-bubu",
    "/shop?category=new-in",
    "/custom",
    "/order-guide",
    "/faq",
    "/about",
    "/contact",
    "/cart",
    "/refund-policy",
    "/privacy",
    "/terms",
  ];

  return [
    ...pages.map((path) => ({
      url: `${SITE.url}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...getAllProducts().map((product) => ({
      url: `${SITE.url}${productPath(product)}`,
      lastModified: new Date(product.created_at),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}

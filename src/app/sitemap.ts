import type { MetadataRoute } from "next";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/products", "/categories", "/gallery", "/about", "/contact", "/cart", "/checkout"].map((p) => ({
    url: `${SITE.url}${p}`,
  }));
  return [
    ...pages,
    ...CATEGORIES.map((c) => ({ url: `${SITE.url}/category/${c.slug}` })),
    ...PRODUCTS.map((p) => ({ url: `${SITE.url}/product/${p.slug}` })),
  ];
}

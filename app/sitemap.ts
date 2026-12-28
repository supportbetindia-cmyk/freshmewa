import type { MetadataRoute } from "next";
import { comboPath, combos, flavours, productPath, routes, siteUrl } from "@/lib/content";
import { listPublishedCategories, listPublishedPosts } from "@/lib/db/posts";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["/", routes.shop, ...flavours.map((f) => productPath(f.slug)), ...combos.map((c) => comboPath(c.slug)), routes.story, routes.shipping, routes.privacy, routes.terms, "/blog"];
  const posts = await listPublishedPosts().catch(() => []);
  const categories = await listPublishedCategories().catch(() => []);
  return [
    ...pages.map((p) => ({ url: siteUrl + p })),
    ...posts.map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: p.publishedAt ?? undefined })),
    ...categories.map((c) => ({ url: `${siteUrl}/blog/category/${c.slug}` })),
  ];
}

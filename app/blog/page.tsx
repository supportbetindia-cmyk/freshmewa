import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/content";
import { listPublishedCategories, listPublishedPosts } from "@/lib/db/posts";
import PostCard from "./PostCard";

export const metadata: Metadata = pageMeta(
  {
    title: "Fresh Mewa Blog | Makhana Recipes and Healthy Snack Ideas",
    description: "Explore delicious makhana recipes and healthy snacking ideas with Fresh Mewa. Discover nutrition tips, flavour inspiration and easy snack ideas.",
  },
  "/blog",
);

export default async function BlogPage() {
  const [posts, cats] = await Promise.all([listPublishedPosts(), listPublishedCategories()]);
  console.log(posts)

  return (
    <main className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 lg:pt-32">
      <h1 className="font-poster text-5xl text-forest text-center sm:text-6xl">Blog</h1>

      {cats.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Categories">
          {cats.map((c) => (
            <li key={c.slug}>
              <Link href={`/blog/category/${c.slug}`} className="rounded-full border border-forest/20 px-4 py-1.5 text-sm font-semibold text-forest hover:border-forest">
                {c.name} <span className="opacity-60">({c.count})</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {posts.length === 0 ? (
        <p className="mt-6 text-ink-muted">No posts yet — check back soon.</p>
      ) : (
        <ul className="mt-8 grid gap-5  sm:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} sizes="(min-width: 640px) 30rem, 100vw" />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
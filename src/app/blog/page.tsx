import type { Metadata } from "next";
import Link from "next/link";
import { getAllBlogPosts } from "@/lib/content";
import type { BlogCategory } from "@/types/content";

export const metadata: Metadata = {
  title: "Insights | Perttos Digital",
  description:
    "Practical articles on product development, ecommerce growth, and building better digital businesses.",
};

function getCategoryLabel(category: BlogCategory): string {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

export default async function BlogPage() {
  const blogPosts = await getAllBlogPosts();

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-24">
      <header className="mb-12 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Insights
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          Ideas for building and growing online.
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Useful guidance on product engineering, ecommerce, and sustainable
          digital growth.
        </p>
      </header>

      {blogPosts.length > 0 ? (
        <ul className="grid gap-6 md:grid-cols-2">
          {blogPosts.map((blogPost) => (
            <li key={blogPost.slug}>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
                <p className="text-sm font-semibold text-muted-foreground">
                  {getCategoryLabel(blogPost.category)}
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                  <Link
                    className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    href={`/blog/${blogPost.slug}`}
                  >
                    {blogPost.title}
                  </Link>
                </h2>
                <p className="mt-4 leading-7 text-muted-foreground">
                  {blogPost.excerpt}
                </p>
                <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-6 text-sm text-muted-foreground">
                  <time dateTime={blogPost.publishedAt}>
                    {blogPost.publishedAt}
                  </time>
                  <span>{blogPost.readingTime}</span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl bg-muted p-6 text-muted-foreground">
          No articles have been published yet.
        </p>
      )}
    </main>
  );
}

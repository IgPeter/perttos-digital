import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/content";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const blogPosts = await getAllBlogPosts();
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blogPost = await getBlogPostBySlug(slug);

  if (!blogPost) {
    notFound();
  }

  return {
    title: `${blogPost.title} | Perttos Digital`,
    description: blogPost.excerpt,
    openGraph: {
      title: blogPost.title,
      description: blogPost.excerpt,
      type: "article",
      publishedTime: blogPost.publishedAt,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const blogPost = await getBlogPostBySlug(slug);

  if (!blogPost) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16 sm:py-24">
      <Link
        className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        href="/blog"
      >
        Back to insights
      </Link>

      <article className="mt-10">
        <header className="border-b border-border pb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {blogPost.category}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            {blogPost.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
            {blogPost.excerpt}
          </p>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <time dateTime={blogPost.publishedAt}>{blogPost.publishedAt}</time>
            <span>{blogPost.readingTime}</span>
          </div>
        </header>

        <div className="mt-8 space-y-5 leading-8 text-foreground [&_a]:font-medium [&_a]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_li]:ml-6 [&_ol]:list-decimal [&_p]:text-muted-foreground [&_ul]:list-disc">
          <MDXRemote source={blogPost.body} />
        </div>
      </article>
    </main>
  );
}

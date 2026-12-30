import type { MetadataRoute } from "next";
import { getAllBlogPosts, getAllCaseStudies } from "@/lib/content";

function getBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://perttos.com").replace(
    /\/+$/,
    "",
  );
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getBaseUrl();
  const [caseStudies, blogPosts] = await Promise.all([
    getAllCaseStudies(),
    getAllBlogPosts(),
  ]);

  return [
    { url: baseUrl },
    { url: `${baseUrl}/work` },
    { url: `${baseUrl}/blog` },
    { url: `${baseUrl}/contact` },
    ...caseStudies.map((caseStudy) => ({
      url: `${baseUrl}/work/${encodeURIComponent(caseStudy.slug)}`,
      lastModified: caseStudy.publishedAt,
    })),
    ...blogPosts.map((blogPost) => ({
      url: `${baseUrl}/blog/${encodeURIComponent(blogPost.slug)}`,
      lastModified: blogPost.publishedAt,
    })),
  ];
}

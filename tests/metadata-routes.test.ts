import { afterEach, describe, expect, it, vi } from "vitest";
import { getAllBlogPosts, getAllCaseStudies } from "../src/lib/content";
import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("metadata routes", () => {
  it("includes the static pages and all MDX content in the sitemap", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://www.example.test/");

    const [entries, caseStudies, blogPosts] = await Promise.all([
      sitemap(),
      getAllCaseStudies(),
      getAllBlogPosts(),
    ]);

    expect(entries).toEqual(
      expect.arrayContaining([
        { url: "https://www.example.test" },
        { url: "https://www.example.test/work" },
        { url: "https://www.example.test/blog" },
        { url: "https://www.example.test/contact" },
        ...caseStudies.map((caseStudy) => ({
          url: `https://www.example.test/work/${encodeURIComponent(caseStudy.slug)}`,
          lastModified: caseStudy.publishedAt,
        })),
        ...blogPosts.map((blogPost) => ({
          url: `https://www.example.test/blog/${encodeURIComponent(blogPost.slug)}`,
          lastModified: blogPost.publishedAt,
        })),
      ]),
    );
    expect(entries).toHaveLength(4 + caseStudies.length + blogPosts.length);
  });

  it("allows all crawlers, excludes API paths, and uses the default site URL", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");

    expect(robots()).toEqual({
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
      sitemap: "https://perttos.com/sitemap.xml",
    });
  });
});

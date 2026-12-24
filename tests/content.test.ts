import { describe, expect, it } from "vitest";
import {
  getAllBlogPosts,
  getAllCaseStudies,
  getBlogPostBySlug,
  getCaseStudyBySlug,
} from "../src/lib/content";

describe("MDX content", () => {
  it("loads the sample case study with its required fields", async () => {
    const caseStudies = await getAllCaseStudies();
    const caseStudy = caseStudies.find(
      ({ slug }) => slug === "fintech-mobile-scale",
    );

    expect(caseStudy).toBeDefined();
    expect(caseStudy).toMatchObject({
      title: expect.any(String),
      slug: "fintech-mobile-scale",
      client: expect.any(String),
      category: "app-development",
      summary: expect.any(String),
      metrics: expect.arrayContaining([expect.any(String)]),
      publishedAt: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
      featured: expect.any(Boolean),
    });
  });

  it("loads a case study body by slug and returns null for an unknown slug", async () => {
    const caseStudy = await getCaseStudyBySlug("fintech-mobile-scale");

    expect(caseStudy).not.toBeNull();
    expect(caseStudy).toMatchObject({
      slug: "fintech-mobile-scale",
      body: expect.stringContaining("The challenge"),
    });
    await expect(getCaseStudyBySlug("no-such-case-study")).resolves.toBeNull();
  });

  it("loads the sample blog post with its required fields", async () => {
    const blogPosts = await getAllBlogPosts();
    const blogPost = blogPosts.find(
      ({ slug }) => slug === "increasing-ecommerce-conversions",
    );

    expect(blogPost).toBeDefined();
    expect(blogPost).toMatchObject({
      title: expect.any(String),
      slug: "increasing-ecommerce-conversions",
      excerpt: expect.any(String),
      category: "growth",
      publishedAt: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
      readingTime: expect.stringMatching(/^\d+ min read$/),
    });
  });

  it("loads a blog post body by slug and returns null for an unknown slug", async () => {
    const blogPost = await getBlogPostBySlug(
      "increasing-ecommerce-conversions",
    );

    expect(blogPost).not.toBeNull();
    expect(blogPost).toMatchObject({
      slug: "increasing-ecommerce-conversions",
      body: expect.stringContaining("conversion problems"),
    });
    await expect(getBlogPostBySlug("no-such-blog-post")).resolves.toBeNull();
  });
});

import { describe, expect, it } from "vitest";
import {
  getAllBlogPosts,
  getAllCaseStudies,
  getBlogPostBySlug,
  getCaseStudyBySlug,
  sortFeaturedCaseStudies,
} from "../src/lib/content";

describe("MDX content", () => {
  it("loads an existing case study with its required fields", async () => {
    const caseStudies = await getAllCaseStudies();
    const caseStudy = caseStudies.find(({ slug }) => slug === "PTE");

    expect(caseStudy).toBeDefined();
    expect(caseStudy).toMatchObject({
      title: expect.any(String),
      slug: "PTE",
      client: expect.any(String),
      category: "app-development",
      summary: expect.any(String),
      metrics: expect.arrayContaining([expect.any(String)]),
      publishedAt: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
      featured: expect.any(Boolean),
    });
  });

  it("loads a case study body by slug and returns null for an unknown slug", async () => {
    const caseStudy = await getCaseStudyBySlug("PTE");

    expect(caseStudy).not.toBeNull();
    expect(caseStudy).toMatchObject({
      slug: "PTE",
      body: expect.stringContaining(
        "The Perttos Ecosystem - PTE is a product",
      ),
    });
    await expect(getCaseStudyBySlug("no-such-case-study")).resolves.toBeNull();
  });

  it("loads all seven portfolio projects with their supplied image galleries", async () => {
    const expectedProjects = {
      PTE: {
        platform: "web",
        gallery: [
          "/images/work/PTE/perttos-ecosystem(PTE).png",
          "/images/work/PTE/pte-how-it-works.png",
          "/images/work/PTE/pte-login.png",
        ],
      },
      bsdc: {
        platform: "web",
        gallery: [
          "/images/work/bsdc/bsdc_1.png",
          "/images/work/bsdc/bsdc_2.png",
          "/images/work/bsdc/bsdc_3.png",
          "/images/work/bsdc/bsdc_4.png",
        ],
        mobileGallery: ["/images/work/bsdc/mobile/bsdc_mobile.jpg"],
      },
      bsdlg: {
        platform: "web",
        gallery: [
          "/images/work/bsdlg/bsdlg_1.png",
          "/images/work/bsdlg/bsdlg_2.png",
          "/images/work/bsdlg/bsdlg_3.png",
        ],
        mobileGallery: [
          "/images/work/bsdlg/mobile/bsdlg_mobile_1.jpg",
          "/images/work/bsdlg/mobile/bsdlg_mobile_2.jpg",
        ],
      },
      bsims: {
        platform: "web",
        gallery: [
          "/images/work/bsims/bsims_1.png",
          "/images/work/bsims/bsims_2.png",
          "/images/work/bsims/bsims_3.png",
          "/images/work/bsims/bsims_4.png",
        ],
        mobileGallery: [
          "/images/work/bsims/mobile/bsims_mobile_1.jpg",
          "/images/work/bsims/mobile/bsims_mobile_2.jpg",
          "/images/work/bsims/mobile/bsims_mobile_3.jpg",
        ],
      },
      bssw: {
        platform: "web",
        gallery: [
          "/images/work/bssw/bssw_1.png",
          "/images/work/bssw/bssw_2.png",
          "/images/work/bssw/bssw_3.png",
        ],
      },
      "client-account": {
        platform: "mobile",
        gallery: [
          "/images/work/client-account/1000657503.jpg",
          "/images/work/client-account/1000657504.jpg",
          "/images/work/client-account/1000657505.jpg",
        ],
      },
      pastortibipetersonline: {
        platform: "mobile",
        gallery: [
          "/images/work/pastortibipetersonline/ptp_mobile_1.jpg",
          "/images/work/pastortibipetersonline/ptp_mobile_2.jpg",
          "/images/work/pastortibipetersonline/ptp_mobile_3.jpg",
          "/images/work/pastortibipetersonline/ptp_mobile_4.jpg",
          "/images/work/pastortibipetersonline/ptp_mobile_5.jpg",
          "/images/work/pastortibipetersonline/ptp_mobile_6.jpg",
          "/images/work/pastortibipetersonline/ptp_mobile_7.jpg",
          "/images/work/pastortibipetersonline/ptp_mobile_8.jpg",
        ],
      },
    } as const;
    const caseStudies = await getAllCaseStudies();

    expect(caseStudies.filter(({ slug }) => slug in expectedProjects)).toHaveLength(7);

    for (const [slug, expected] of Object.entries(expectedProjects)) {
      const caseStudy = caseStudies.find((study) => study.slug === slug);

      expect(caseStudy).toMatchObject({
        platform: expected.platform,
        coverImage: expected.gallery[0],
        gallery: expected.gallery,
        ...("mobileGallery" in expected
          ? { mobileGallery: expected.mobileGallery }
          : {}),
      });
    }
  });

  it("sorts explicitly ordered featured case studies before unranked studies", async () => {
    const caseStudies = await getAllCaseStudies();
    const featuredCaseStudies = caseStudies.filter(
      (caseStudy) => caseStudy.featured,
    );

    expect(
      featuredCaseStudies.every(
        (caseStudy) => caseStudy.featuredOrder !== undefined,
      ),
    ).toBe(true);
    expect(
      sortFeaturedCaseStudies(featuredCaseStudies).map(({ slug }) => slug),
    ).toEqual(["pastortibipetersonline", "PTE", "bsims", "bsdlg"]);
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

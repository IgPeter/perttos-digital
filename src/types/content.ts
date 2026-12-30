export type CaseStudyCategory = "app-development" | "growth-sales";

export type CaseStudyPlatform = "web" | "mobile";

export type BlogCategory = "engineering" | "growth" | "business";

export interface CaseStudy {
  title: string;
  slug: string;
  client: string;
  category: CaseStudyCategory;
  platform?: CaseStudyPlatform;
  coverImage?: string;
  gallery?: string[];
  mobileGallery?: string[];
  liveUrl?: string;
  summary: string;
  metrics: string[];
  publishedAt: string;
  featured: boolean;
  featuredOrder?: number;
}

export interface CaseStudyWithBody extends CaseStudy {
  body: string;
}

export interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  readingTime: string;
}

export interface BlogPostWithBody extends BlogPost {
  body: string;
}

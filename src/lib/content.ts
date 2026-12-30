import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import type {
  BlogCategory,
  BlogPost,
  BlogPostWithBody,
  CaseStudy,
  CaseStudyCategory,
  CaseStudyPlatform,
  CaseStudyWithBody,
} from "@/types/content";

type ParsedMdx = {
  data: Record<string, unknown>;
  body: string;
};

const CONTENT_DIRECTORY = path.join(process.cwd(), "content");
const CASE_STUDIES_DIRECTORY = path.join(CONTENT_DIRECTORY, "case-studies");
const BLOG_DIRECTORY = path.join(CONTENT_DIRECTORY, "blog");
const CASE_STUDY_CATEGORIES: readonly CaseStudyCategory[] = [
  "app-development",
  "growth-sales",
];
const CASE_STUDY_PLATFORMS: readonly CaseStudyPlatform[] = ["web", "mobile"];
const BLOG_CATEGORIES: readonly BlogCategory[] = [
  "engineering",
  "growth",
  "business",
];

function isMissingPathError(error: unknown): boolean {
  return error instanceof Error && "code" in error && error.code === "ENOENT";
}

function describeError(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

async function getMdxFilePaths(directory: string): Promise<string[]> {
  let entries;

  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (isMissingPathError(error)) {
      return [];
    }

    throw new Error(
      `Unable to read MDX content directory "${directory}": ${describeError(error)}`,
    );
  }

  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
    .map((entry) => path.join(directory, entry.name))
    .sort();
}

async function parseMdxFile(filePath: string): Promise<ParsedMdx> {
  let source: string;

  try {
    source = await readFile(filePath, "utf8");
  } catch (error) {
    throw new Error(
      `Unable to read MDX file "${filePath}": ${describeError(error)}`,
    );
  }

  let parsed: ReturnType<typeof matter>;

  try {
    parsed = matter(source);
  } catch (error) {
    throw new Error(
      `Invalid YAML frontmatter in "${filePath}": ${describeError(error)}`,
    );
  }

  if (
    typeof parsed.data !== "object" ||
    parsed.data === null ||
    Array.isArray(parsed.data)
  ) {
    throw new Error(`Frontmatter in "${filePath}" must be a YAML object.`);
  }

  return {
    data: parsed.data,
    body: parsed.content.trim(),
  };
}

function requireString(
  data: Record<string, unknown>,
  field: string,
  filePath: string,
): string {
  const value = data[field];

  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(
      `Invalid frontmatter in "${filePath}": "${field}" must be a non-empty string.`,
    );
  }

  return value;
}

function getOptionalString(
  data: Record<string, unknown>,
  field: string,
  filePath: string,
): string | undefined {
  const value = data[field];

  if (value === undefined) {
    return undefined;
  }

  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(
      `Invalid frontmatter in "${filePath}": "${field}" must be a non-empty string.`,
    );
  }

  return value;
}

function requireCategory<T extends string>(
  data: Record<string, unknown>,
  field: string,
  allowedValues: readonly T[],
  filePath: string,
): T {
  const value = data[field];

  if (
    typeof value !== "string" ||
    !allowedValues.some((allowedValue) => allowedValue === value)
  ) {
    throw new Error(
      `Invalid frontmatter in "${filePath}": "${field}" must be one of ${allowedValues
        .map((allowedValue) => `"${allowedValue}"`)
        .join(", ")}.`,
    );
  }

  return value as T;
}

function isNonEmptyStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item: unknown) => typeof item === "string" && item.trim().length > 0,
    )
  );
}

function getOptionalStringArray(
  data: Record<string, unknown>,
  field: string,
  filePath: string,
): string[] | undefined {
  const value = data[field];

  if (value === undefined) {
    return undefined;
  }

  if (!isNonEmptyStringArray(value)) {
    throw new Error(
      `Invalid frontmatter in "${filePath}": "${field}" must be an array of non-empty strings.`,
    );
  }

  return value;
}

function requirePublishedAt(
  data: Record<string, unknown>,
  filePath: string,
): string {
  const value = requireString(data, "publishedAt", filePath);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error(
      `Invalid frontmatter in "${filePath}": "publishedAt" must use YYYY-MM-DD format.`,
    );
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    throw new Error(
      `Invalid frontmatter in "${filePath}": "publishedAt" must be a valid calendar date.`,
    );
  }

  return value;
}

function getMetrics(data: Record<string, unknown>, filePath: string): string[] {
  const value = data.metrics;

  if (!isNonEmptyStringArray(value)) {
    throw new Error(
      `Invalid frontmatter in "${filePath}": "metrics" must be an array of non-empty strings.`,
    );
  }

  return value;
}

function getFeatured(data: Record<string, unknown>, filePath: string): boolean {
  const value = data.featured;

  if (value === undefined) {
    return false;
  }

  if (typeof value !== "boolean") {
    throw new Error(
      `Invalid frontmatter in "${filePath}": "featured" must be a boolean.`,
    );
  }

  return value;
}

function getOptionalPositiveInteger(
  data: Record<string, unknown>,
  field: string,
  filePath: string,
): number | undefined {
  const value = data[field];

  if (value === undefined) {
    return undefined;
  }

  if (typeof value !== "number" || !Number.isInteger(value) || value < 1) {
    throw new Error(
      `Invalid frontmatter in "${filePath}": "${field}" must be a positive integer.`,
    );
  }

  return value;
}

function getSlug(filePath: string): string {
  return path.basename(filePath, path.extname(filePath));
}

function toCaseStudy(
  data: Record<string, unknown>,
  filePath: string,
): CaseStudy {
  return {
    title: requireString(data, "title", filePath),
    slug: getSlug(filePath),
    client: requireString(data, "client", filePath),
    category: requireCategory(
      data,
      "category",
      CASE_STUDY_CATEGORIES,
      filePath,
    ),
    platform:
      data.platform === undefined
        ? undefined
        : requireCategory(
            data,
            "platform",
            CASE_STUDY_PLATFORMS,
            filePath,
          ),
    coverImage: getOptionalString(data, "coverImage", filePath),
    gallery: getOptionalStringArray(data, "gallery", filePath),
    mobileGallery: getOptionalStringArray(data, "mobileGallery", filePath),
    liveUrl: getOptionalString(data, "liveUrl", filePath),
    summary: requireString(data, "summary", filePath),
    metrics: getMetrics(data, filePath),
    publishedAt: requirePublishedAt(data, filePath),
    featured: getFeatured(data, filePath),
    featuredOrder: getOptionalPositiveInteger(data, "featuredOrder", filePath),
  };
}

function toBlogPost(
  data: Record<string, unknown>,
  filePath: string,
  body: string,
): BlogPost {
  const wordCount = body.match(/\S+/g)?.length ?? 0;

  return {
    title: requireString(data, "title", filePath),
    slug: getSlug(filePath),
    excerpt: requireString(data, "excerpt", filePath),
    category: requireCategory(data, "category", BLOG_CATEGORIES, filePath),
    publishedAt: requirePublishedAt(data, filePath),
    readingTime: `${Math.max(1, Math.ceil(wordCount / 200))} min read`,
  };
}

async function findFileBySlug(
  directory: string,
  slug: string,
): Promise<string | null> {
  const filePaths = await getMdxFilePaths(directory);
  return filePaths.find((filePath) => getSlug(filePath) === slug) ?? null;
}

export async function getAllCaseStudies(): Promise<CaseStudy[]> {
  "use cache";

  const filePaths = await getMdxFilePaths(CASE_STUDIES_DIRECTORY);
  const caseStudies = await Promise.all(
    filePaths.map(async (filePath) => {
      const { data } = await parseMdxFile(filePath);
      return toCaseStudy(data, filePath);
    }),
  );

  return caseStudies.sort((first, second) =>
    second.publishedAt.localeCompare(first.publishedAt),
  );
}

export function sortFeaturedCaseStudies(
  caseStudies: readonly CaseStudy[],
): CaseStudy[] {
  return [...caseStudies].sort((first, second) => {
    if (first.featuredOrder === undefined) {
      return second.featuredOrder === undefined ? 0 : 1;
    }

    if (second.featuredOrder === undefined) {
      return -1;
    }

    return first.featuredOrder - second.featuredOrder;
  });
}

export async function getCaseStudyBySlug(
  slug: string,
): Promise<CaseStudyWithBody | null> {
  "use cache";

  const filePath = await findFileBySlug(CASE_STUDIES_DIRECTORY, slug);

  if (filePath === null) {
    return null;
  }

  const parsed = await parseMdxFile(filePath);
  return { ...toCaseStudy(parsed.data, filePath), body: parsed.body };
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  "use cache";

  const filePaths = await getMdxFilePaths(BLOG_DIRECTORY);
  const blogPosts = await Promise.all(
    filePaths.map(async (filePath) => {
      const parsed = await parseMdxFile(filePath);
      return toBlogPost(parsed.data, filePath, parsed.body);
    }),
  );

  return blogPosts.sort((first, second) =>
    second.publishedAt.localeCompare(first.publishedAt),
  );
}

export async function getBlogPostBySlug(
  slug: string,
): Promise<BlogPostWithBody | null> {
  "use cache";

  const filePath = await findFileBySlug(BLOG_DIRECTORY, slug);

  if (filePath === null) {
    return null;
  }

  const parsed = await parseMdxFile(filePath);
  return {
    ...toBlogPost(parsed.data, filePath, parsed.body),
    body: parsed.body,
  };
}

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { calculateReadingTime } from "./utils";

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  summary?: string;
  featured?: boolean;
  homeFeatured?: boolean;
  coverImage?: string;
  related?: string[];
  content: string;
  readingTime: number;
}

const postsDirectory = path.join(process.cwd(), "content", "blog");

export async function getPosts(): Promise<BlogPost[]> {
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => {
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);
      const slug = fileName.replace(/\.mdx$/, "");

      return {
        slug,
        title: data.title || "",
        date: data.date || "",
        tags: data.tags || [],
        excerpt: data.excerpt || "",
        summary: data.summary || undefined,
        featured: data.featured || false,
        homeFeatured: data.homeFeatured || false,
        coverImage: data.coverImage || undefined,
        related: Array.isArray(data.related) ? data.related : undefined,
        content,
        readingTime: calculateReadingTime(content),
      };
    });

  return allPostsData.sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    if (!getAllSlugs().includes(slug)) return null;
    const fullPath = path.join(postsDirectory, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title || "",
      date: data.date || "",
      tags: data.tags || [],
      excerpt: data.excerpt || "",
      summary: data.summary || undefined,
      featured: data.featured || false,
      homeFeatured: data.homeFeatured || false,
      coverImage: data.coverImage || undefined,
      related: Array.isArray(data.related) ? data.related : undefined,
      content,
      readingTime: calculateReadingTime(content),
    };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      console.error(`Error reading post ${slug}:`, error);
    }
    return null;
  }
}

export async function getFeaturedPosts(): Promise<BlogPost[]> {
  const allPosts = await getPosts();
  return allPosts.filter((post) => post.featured);
}

export async function getHomeFeaturedPosts(): Promise<BlogPost[]> {
  const allPosts = await getPosts();
  return allPosts.filter((post) => post.homeFeatured);
}

export async function getPostsByTag(tag: string): Promise<BlogPost[]> {
  const allPosts = await getPosts();
  return allPosts.filter((post) =>
    post.tags.some((postTag) =>
      postTag.toLowerCase() === tag.toLowerCase()
    )
  );
}

function seriesKey(slug: string): string {
  return slug.includes("-part-") ? slug.split("-part-")[0] : slug;
}

export async function getPostsBySlugs(slugs: string[]): Promise<BlogPost[]> {
  const allPosts = await getPosts();
  const bySlug = new Map(allPosts.map((post) => [post.slug, post]));
  return slugs
    .map((slug) => bySlug.get(slug))
    .filter((post): post is BlogPost => Boolean(post));
}

export async function getRelatedPosts(
  currentSlug: string,
  tags: string[],
  limit: number = 4
): Promise<BlogPost[]> {
  const normalizedTags = tags.map((tag) => tag.toLowerCase());
  const allPosts = await getPosts();

  const scored = allPosts
    .filter((post) => post.slug !== currentSlug)
    .map((post) => ({
      post,
      sharedCount: post.tags.filter((postTag) =>
        normalizedTags.includes(postTag.toLowerCase())
      ).length,
    }))
    .filter(({ sharedCount }) => sharedCount > 0)
    .sort((a, b) => {
      if (b.sharedCount !== a.sharedCount) return b.sharedCount - a.sharedCount;
      return new Date(b.post.date).getTime() - new Date(a.post.date).getTime();
    });

  const selected: BlogPost[] = [];
  const skipped: BlogPost[] = [];
  const usedSeries = new Set<string>();

  for (const { post } of scored) {
    if (selected.length >= limit) break;
    const key = seriesKey(post.slug);
    if (usedSeries.has(key)) {
      skipped.push(post);
      continue;
    }
    usedSeries.add(key);
    selected.push(post);
  }

  for (const post of skipped) {
    if (selected.length >= limit) break;
    selected.push(post);
  }

  return selected;
}

export async function getAllTags(): Promise<string[]> {
  const allPosts = await getPosts();
  const allTags = allPosts.flatMap((post) => post.tags);
  return Array.from(new Set(allTags)).sort();
}

export function getAllSlugs(): string[] {
  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => fileName.replace(/\.mdx$/, ""));
}

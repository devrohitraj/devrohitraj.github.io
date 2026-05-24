import type { PostMeta } from "@/lib/mdx";

export interface Heading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[`~!@#$%^&*()+=,.?/:;'"[\]{}<>\\|]/g, "")
    .replace(/\s+/g, "-");
}

export function extractHeadings(content: string): Heading[] {
  return content
    .split("\n")
    .map((line) => line.match(/^(##|###)\s+(.*)$/))
    .filter((match): match is RegExpMatchArray => Boolean(match))
    .map((match) => ({
      level: match[1] === "##" ? 2 : 3,
      text: match[2].trim(),
      id: slugify(match[2]),
    }));
}

export function getRelatedPosts(
  posts: PostMeta[],
  currentPost: PostMeta,
  limit = 3
): PostMeta[] {
  return posts
    .filter((post) => post.slug !== currentPost.slug)
    .map((post) => {
      const sharedTags = post.tags.filter((tag) => currentPost.tags.includes(tag)).length;
      const sameCategory = post.category === currentPost.category ? 1 : 0;

      return {
        post,
        score: sharedTags * 3 + sameCategory,
      };
    })
    .filter((entry) => entry.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        new Date(b.post.date).getTime() - new Date(a.post.date).getTime()
    )
    .slice(0, limit)
    .map((entry) => entry.post);
}

export function getAdjacentPosts(posts: PostMeta[], currentSlug: string) {
  const currentIndex = posts.findIndex((post) => post.slug === currentSlug);

  if (currentIndex === -1) {
    return {
      previous: null,
      next: null,
    };
  }

  return {
    previous: posts[currentIndex - 1] ?? null,
    next: posts[currentIndex + 1] ?? null,
  };
}

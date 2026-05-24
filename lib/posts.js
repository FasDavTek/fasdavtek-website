import { post as post1 } from "@/content/posts/nigeria-digital-government";
import { post as post2 } from "@/content/posts/llms-enterprise-software";
import { post as post3 } from "@/content/posts/building-licensing-platform";

export const allPosts = [post1, post2, post3].sort(
  (a, b) => new Date(b.date) - new Date(a.date)
);

export function getPostBySlug(slug) {
  return allPosts.find((p) => p.slug === slug) ?? null;
}

export function getAllSlugs() {
  return allPosts.map((p) => p.slug);
}

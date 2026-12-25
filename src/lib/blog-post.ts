/**
 * One blog post for its page: the facts from src/lib/blog.ts and the text of
 * that article only. The route's loader imports this file when a post opens,
 * so other pages never download the blog, and a post does not download the
 * other articles. The loader finishes before the page renders, so the
 * prerendered HTML still holds the whole article.
 */
import type { ArticleBody } from "@/content/blog/blocks";
import { getPostBySlug } from "@/lib/blog";

const BODIES = import.meta.glob<ArticleBody>(
  ["/src/content/blog/*.ts", "!**/index.ts", "!**/blocks.ts"],
  { import: "body" },
);

export async function loadPost(slug: string) {
  const post = getPostBySlug(slug);
  const load = BODIES[`/src/content/blog/${slug}.ts`];
  return post && load ? { post, body: await load() } : undefined;
}

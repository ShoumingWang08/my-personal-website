import "server-only";
import { cacheTag } from "next/cache";
import { getSupabase } from "@/lib/supabase";

export type Comment = {
  id: string;
  post_slug: string;
  author_name: string;
  body: string;
  created_at: string;
};

export function slugify(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function commentsTag(postSlug: string) {
  return `comments:${postSlug}`;
}

export async function getComments(postSlug: string): Promise<Comment[] | null> {
  "use cache";
  cacheTag(commentsTag(postSlug));

  const supabase = getSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("comments")
    .select("id, post_slug, author_name, body, created_at")
    .eq("post_slug", postSlug)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Failed to load comments", error);
    return [];
  }
  return data;
}

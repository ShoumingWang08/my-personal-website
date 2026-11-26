"use server";

import { updateTag } from "next/cache";
import { getSupabase } from "@/lib/supabase";
import { commentsTag } from "@/lib/comments";

export type CommentFormState = {
  ok: boolean;
  message: string;
};

export async function addComment(
  _prev: CommentFormState,
  formData: FormData,
): Promise<CommentFormState> {
  // Honeypot: real users never see or fill this field.
  if (formData.get("website")) {
    return { ok: true, message: "Thanks for your comment!" };
  }

  const postSlug = String(formData.get("postSlug") ?? "").trim();
  const authorName = String(formData.get("authorName") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();

  if (!postSlug || postSlug.length > 200) {
    return { ok: false, message: "Unknown post." };
  }
  if (!authorName || authorName.length > 50) {
    return { ok: false, message: "Please enter a name (max 50 characters)." };
  }
  if (!body || body.length > 2000) {
    return { ok: false, message: "Comment must be 1–2000 characters." };
  }

  const supabase = getSupabase();
  if (!supabase) {
    return { ok: false, message: "Comments aren't configured yet." };
  }

  const { error } = await supabase
    .from("comments")
    .insert({ post_slug: postSlug, author_name: authorName, body });

  if (error) {
    console.error("Failed to add comment", error);
    return { ok: false, message: "Something went wrong. Please try again." };
  }

  updateTag(commentsTag(postSlug));
  return { ok: true, message: "Thanks for your comment!" };
}

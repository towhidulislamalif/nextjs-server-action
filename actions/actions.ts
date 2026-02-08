"use server";

import { createPost } from "@/lib/data";

export async function createPostAction(title: string) {
  const post = createPost(title);
  return post;
}

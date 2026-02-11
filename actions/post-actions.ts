"use server";

import { createPost } from "@/lib/data";
import { revalidatePath } from "next/cache";
import * as z from "zod";

const postSchema = z.object({
  title: z
    .string({ error: "Title is required" })
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(120, "Title must be at most 120 characters"),
});

export async function createPostAction(_: any, formData: FormData) {
  const raw = Object.fromEntries(formData);
  const result = postSchema.safeParse(raw);

  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors;

    return {
      message: "Please fix the errors below.",
      fieldErrors: {
        title: fieldErrors.title?.[0] || "",
      },
    };
  }

  createPost(result.data.title);

  revalidatePath("/");

  return {
    message: "Post created successfully!",
    fieldErrors: {
      title: "",
    },
  };
}

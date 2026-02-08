import { createPost, getPosts } from "@/lib/data";

export async function GET() {
  return Response.json({ posts: getPosts() });
}

export async function POST(request: Request) {
  const body = await request.json();
  const post = createPost(body.title);
  return Response.json({ post });
}

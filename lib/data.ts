export type Post = {
  id: string;
  title: string;
};

let posts: Post[] = [
  { id: crypto.randomUUID(), title: "Hello client" },
  { id: crypto.randomUUID(), title: "Hello server" },
];

export function getPosts() {
  return posts;
}

export function createPost(title: string) {
  const post = { id: crypto.randomUUID(), title };
  posts = [post, ...posts];
  return post;
}

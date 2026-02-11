import { Example, Wrapper } from "@/components/wrapper/wrapper";
// import Posts from "@/components/posts";
// import { Label } from "@/components/ui/label";
// import { Input } from "@/components/ui/input";
// import SubmitButton from "@/components/submit-button";
import { Item, ItemContent, ItemTitle } from "@/components/ui/item";
import { getPosts } from "@/lib/data";
// import { revalidatePath } from "next/cache";
import FormPost from "@/components/form-post";

export default function Page() {
  // async function createPostFromForm(formData: FormData) {
  //   "use server";
  //   await new Promise((resolve) => setTimeout(resolve, 500));

  //   const title = formData.get("title");

  //   if (typeof title !== "string") {
  //     throw new Error("Invalid title");
  //   }

  //   createPost(title);

  //   revalidatePath("/");
  // }

  const posts = getPosts();

  return (
    <Wrapper>
      {/* <Posts /> */}
      <Example className="items-center">
        <section className="space-y-5">
          <h1>A Simple Post Feature: Exploring Mutations</h1>

          {/* <form action={createPostFromForm}>
            <div className="flex flex-col gap-3">
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input type="text" name="title" id="title" required />
              </div>
              <SubmitButton />
            </div>
          </form> */}
          <FormPost />

          <div className="flex w-full flex-col gap-6">
            {posts.map((post) => (
              <Item key={post.id} variant="outline">
                <ItemContent>
                  <ItemTitle>{post.title}</ItemTitle>
                </ItemContent>
              </Item>
            ))}
          </div>
        </section>
      </Example>
    </Wrapper>
  );
}

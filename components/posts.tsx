"use client";

import React from "react";
import { Example } from "./wrapper/wrapper";
import { Field, FieldGroup, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { Item, ItemContent, ItemTitle } from "./ui/item";
import { Skeleton } from "./ui/skeleton";
import { createPostAction } from "@/actions/actions";

type InputProps = {
  title: string;
};

export default function Posts() {
  // const [posts, setPosts] = React.useState([
  //   { id: crypto.randomUUID(), title: "Hello client" },
  //   { id: crypto.randomUUID(), title: "Hello server" },
  // ]);

  const [posts, setPosts] = React.useState<Record<string, string>[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isSaving, setIsSaving] = React.useState(false);

  const form = useForm<InputProps>({
    defaultValues: {
      title: "",
    },
  });

  const fetchPosts = async () => {
    setIsLoading(true);

    const response = await fetch("/api/posts");
    const data = await response.json();

    setPosts(data.posts);

    setIsLoading(false);
  };

  React.useEffect(() => {
    fetchPosts();
  }, []);

  const onSubmit: SubmitHandler<InputProps> = async (data) => {
    // const latestPost = { id: crypto.randomUUID(), title: data.title };
    // setPosts((prev) => [latestPost, ...prev]);

    setIsSaving(true);

    // await fetch("/api/posts", {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({ title: data.title }),
    // });

    // await fetchPosts();

    const latestPost = await createPostAction(data.title);
    setPosts((prev) => [latestPost, ...prev]);

    form.reset();

    setIsSaving(false);
  };

  return (
    <Example className="items-center">
      <section className="space-y-5">
        <h1>A Simple Post Feature: Exploring Mutations</h1>

        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-3">
            <FieldGroup>
              <Controller
                name="title"
                control={form.control}
                render={({ field }) => (
                  <Field>
                    <FieldLabel htmlFor="title">Title</FieldLabel>
                    <Input {...field} type="text" id="title" required />
                  </Field>
                )}
              />
            </FieldGroup>
            <Button type="submit" disabled={isSaving}>
              Submit
            </Button>
          </div>
        </form>

        {/* list all posts */}
        <div className="flex w-full flex-col gap-6">
          {posts.map((post) => (
            <Item key={post.id} variant="outline">
              <ItemContent>
                <ItemTitle>{post.title}</ItemTitle>
              </ItemContent>
            </Item>
          ))}
        </div>

        {isLoading && (
          <div className="flex items-center gap-4">
            <div className="space-y-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[250px]" />
            </div>
          </div>
        )}
      </section>
    </Example>
  );
}

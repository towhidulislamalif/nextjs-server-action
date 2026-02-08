"use client";

import React from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import SubmitButton from "./submit-button";
import { createPostAction } from "@/actions/post-actions";

export type InitialStateProps = {
  message: string;
  fieldErrors: {
    title: string;
  };
};

const initialState: InitialStateProps = {
  message: "",
  fieldErrors: {
    title: "",
  },
};

export default function FormPost() {
  const [state, formAction, pending] = React.useActionState(
    createPostAction,
    initialState,
  );

  // console.log(state);

  return (
    <form action={formAction}>
      <div className="flex flex-col gap-3">
        <div className="grid gap-2">
          <Label htmlFor="title">Title</Label>
          <Input
            type="text"
            name="title"
            id="title"
            required
            disabled={pending}
          />
        </div>
        {state.fieldErrors.title && (
          <p className="text-sm text-red-500">{state.fieldErrors.title}</p>
        )}
        <SubmitButton />
      </div>
    </form>
  );
}

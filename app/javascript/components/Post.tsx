import React from "react";
import { PostType } from "./types";

export default function Post({ post }: { post: PostType }) {
  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <p>{post.published ? "Published" : "Draft"}</p>
    </div>
  );
}
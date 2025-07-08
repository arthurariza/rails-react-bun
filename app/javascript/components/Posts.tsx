import React from "react";
import Post from "./Post";
import { PostType } from "./types";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export default function Posts() {
  const { data, isLoading } = useQuery<PostType[]>({
    queryKey: ["posts"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/api/v1/posts");
      return res.data;
    }
  });

  return (
    <div>
      {isLoading && <p>Loading...</p>}
      {data && data.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
}

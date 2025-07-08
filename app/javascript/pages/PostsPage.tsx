import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import PostDrawer from "../components/PostDrawer";
import Posts from "../components/Posts";
import { PostType } from "../components/types";

const getPosts = async () => {
  const { data } = await axios.get("http://localhost:3000/api/v1/posts");
  return data;
};

const PostsPage = () => {
  const [openDrawer, setOpenDrawer] = React.useState(false);

  const { data, isLoading, error, refetch } = useQuery<PostType[]>({
    queryKey: ["posts"],
    queryFn: getPosts,
  });

  return (
    <div>
      <h1>Posts</h1>
      <button
        type="button"
        onClick={() => setOpenDrawer(true)}
        className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        New Post
      </button>
      <PostDrawer open={openDrawer} setOpen={setOpenDrawer} />
      <Posts
        isLoading={isLoading}
        error={error}
        posts={data}
        refetch={refetch}
      />
    </div>
  );
};

export default PostsPage;

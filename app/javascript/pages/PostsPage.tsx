import React from "react";
import Posts from "../components/Posts";
import PostDrawer from "../components/PostDrawer";

const PostsPage = () => {
  const [openDrawer, setOpenDrawer] = React.useState(false);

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
      <Posts />
    </div>
  );
};

export default PostsPage;
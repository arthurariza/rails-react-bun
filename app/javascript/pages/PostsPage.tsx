import { useInfiniteQuery } from "@tanstack/react-query";
import React from "react";
import Post from "../components/Post";
import PostDrawer from "../components/PostDrawer";
import api from "../lib/api";

const PostsPage = () => {
  const [openDrawer, setOpenDrawer] = React.useState(false);

  const getPosts = async ({ pageParam }: { pageParam: number }) => {
    const { data } = await api.get(`/posts?page=${pageParam}`);
    return data;
  };

  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => lastPage.meta.next,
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

      {data &&
        data?.pages
          .flatMap((page) => page.posts)
          .map((post) => <Post key={post.id} post={post} />)}

      <div>
        <button
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage || isFetching}
        >
          {isFetchingNextPage
            ? "Loading more..."
            : hasNextPage
              ? "Load More"
              : "Nothing more to load"}
        </button>
      </div>
      <div>{isFetching && !isFetchingNextPage ? "Fetching..." : null}</div>
    </div>
  );
};

export default PostsPage;

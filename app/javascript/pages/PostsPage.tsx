import { useInfiniteQuery } from "@tanstack/react-query";
import { Suspense, lazy } from "react";
import Post from "../components/Post";
import Spinner from "../components/Spinner";
import api from "../lib/api";

const PostDrawer = lazy(() => import("../components/PostDrawer"));

const PostsPage = () => {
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

      <Suspense fallback={<Spinner />}>
        <PostDrawer />
      </Suspense>

      {data &&
        data?.pages
          .flatMap((page) => page.posts)
          .map((post) => <Post key={post.id} post={post} />)}

      <div>
        <button
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage || isFetching}
        >
          {isFetchingNextPage ? (
            <Spinner />
          ) : hasNextPage ? (
            "Load More"
          ) : (
            "Nothing more to load"
          )}
        </button>
      </div>
      <div>{isFetching && !isFetchingNextPage ? <Spinner /> : null}</div>
    </div>
  );
};

export default PostsPage;

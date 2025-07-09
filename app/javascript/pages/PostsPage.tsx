import { useInfiniteQuery } from "@tanstack/react-query";
import Post from "../components/Post";
import PostDrawer from "../components/PostDrawer";
import api from "../lib/api";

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
      <PostDrawer />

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

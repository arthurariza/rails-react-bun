import Post from "./Post";
import { PostType } from "./types";

type PostsProps = {
  isLoading: boolean;
  error: any;
  posts: PostType[] | undefined;
  refetch: () => void;
};

export default function Posts({
  isLoading,
  error,
  posts,
  refetch,
}: PostsProps) {
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <button
        onClick={() => refetch()}
        className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        Refresh Posts
      </button>
      {posts && posts.map((post) => <Post key={post.id} post={post} />)}
    </div>
  );
}

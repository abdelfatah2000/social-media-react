import { usePosts } from "../hooks/usePosts";
import type { FeedParams } from "../interfaces/post.interface";
import PostCard from "./PostCard";
import PostCardSkeleton from "./PostCardSkeleton";

export default function Feed({ only }: { only: FeedParams }) {
  const { posts, isLoading } = usePosts(only);
  if (isLoading) {
    return (
      <>
        <PostCardSkeleton />
        <PostCardSkeleton />
        <PostCardSkeleton />
      </>
    );
  }
  return (
    <>
      {posts ? (
        posts.map((post) => <PostCard key={post._id} post={post} />)
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 shadow-sm">
          No posts yet. Be the first one to publish.
        </div>
      )}
    </>
  );
}

import { LuArrowLeft } from "react-icons/lu";
import { Link, useParams } from "react-router-dom";
import usePost from "../hooks/usePost";
import PostCardSkeleton from "./PostCardSkeleton";
import PostCard from "./PostCard";

export default function PostDetails() {
  const { postId } = useParams();
  const { post, isLoading } = usePost(postId);

  if (isLoading) {
    return (
      <div className="mx-auto mt-2 max-w-3xl space-y-4">
        <PostCardSkeleton />
      </div>
    );
  }

  return (
    <main className="min-w-0">
      <div className="mx-auto mt-2 max-w-3xl space-y-4">
        <Link
          to="/feed"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
        >
          <LuArrowLeft />
          Back
        </Link>

        {post ? (
          <PostCard post={post} hideDetails={true} />
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500 shadow-sm">
            This post is unavailable.
          </div>
        )}
      </div>
    </main>
  );
}

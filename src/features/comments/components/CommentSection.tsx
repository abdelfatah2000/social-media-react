import { useAuth } from "../../auth/context/AuthContext";
import useComments from "../hooks/useComments";
import AddComment from "./AddComment";
import CommentItem from "./CommentItem";
import CommentSkeleton from "./CommentSkeleton";

export default function CommentSection({ postId }: { postId: string }) {
  const { comments, isLoading, hasNextPage } = useComments(postId, 1);
  const { user } = useAuth();
  return (
    <div className="border-t border-slate-200 bg-[#f7f8fa] px-4 py-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
        <div className="flex items-center gap-2">
          <p className="text-sm font-extrabold  tracking-wide text-slate-700">
            Comments
          </p>
          <span className="rounded-full bg-[#e7f3ff] px-2 py-0.5 text-[11px] font-bold text-[#1877f2]">
            {comments.length}
          </span>
        </div>
      </div>
      <div className="space-y-2">
        {isLoading
          ? Array.from({ length: 3 }).map((_, index) => (
              <CommentSkeleton key={index} />
            ))
          : comments.map((comment) => (
              <CommentItem comment={comment} key={comment._id} />
            ))}
        {hasNextPage && (
          <div className="pt-2 text-center">
            <button className="rounded-full border cursor-pointer border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60">
              View all comments
            </button>
          </div>
        )}
      </div>
      <AddComment name={user?.name!} photo={user?.photo!} postId={postId} />
    </div>
  );
}

import { differenceInHours, formatDistanceToNow } from "date-fns";
import type { Comment } from "../interfaces/comment.interface";

export default function CommentItem({ comment }: { comment: Comment }) {
  const formatCommentTime = (date: string): string => {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "";
    }

    if (differenceInHours(new Date(), parsedDate) > 24) {
      return parsedDate.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
    }

    return formatDistanceToNow(parsedDate, { addSuffix: true });
  };
  return (
    <div className="relative flex items-start gap-2">
      <img
        src={comment.commentCreator.photo}
        alt={comment.commentCreator.name}
        className="mt-0.5 h-8 w-8 rounded-full object-cover"
      />
      <div className="min-w-0 flex-1">
        <div className="relative inline-block max-w-full rounded-2xl bg-[#f0f2f5] px-3 py-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-slate-900">
                {comment.commentCreator.name}
              </p>
              <p className="text-xs text-slate-500">
                @{comment.commentCreator.username} .{" "}
                {formatCommentTime(comment.createdAt)}
              </p>
            </div>
          </div>
          {comment.content && (
            <p className="mt-1 whitespace-pre-wrap text-sm text-slate-800">
              {comment.content}
            </p>
          )}
          {comment.image && (
            <img
              src={comment.image}
              alt={comment.content ? comment.content : "Comment"}
              className="mt-2 max-h-52 w-full rounded-lg object-cover"
            />
          )}
        </div>
        <div className="mt-1.5 flex items-center justify-between px-1">
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold text-slate-400">
              {formatCommentTime(comment.createdAt)}
            </span>
            <button className="text-xs font-semibold hover:underline disabled:opacity-60 text-slate-500">
              Like ({comment.likes.length})
            </button>
            <button className="text-xs font-semibold transition hover:underline disabled:opacity-60 text-slate-500 hover:text-[#1877f2]">
              Reply {comment.repliesCount > 0 && `(${comment.repliesCount})`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

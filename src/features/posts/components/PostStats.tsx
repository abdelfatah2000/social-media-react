import { LuRepeat2, LuThumbsUp } from "react-icons/lu";
import { Link } from "react-router-dom";

interface PostStatsProps {
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  postId: string;
  hideDetails?: boolean;
}

export default function PostStats({
  likesCount,
  commentsCount,
  sharesCount,
  postId,
  hideDetails
}: PostStatsProps) {
  return (
    <div className="px-4 pb-2 pt-3 text-sm text-slate-500">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 ">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1877f2] text-white">
            <LuThumbsUp />
          </span>
          <button
            type="button"
            className="font-semibold transition cursor-pointer hover:text-[#1877f2] hover:underline"
          >
            {likesCount} likes
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs sm:gap-3 sm:text-sm">
          <span className="inline-flex items-center gap-1">
            <LuRepeat2 />
            {sharesCount} shares
          </span>
          <span>{commentsCount} comments</span>
          {!hideDetails && (
            <Link
              to={`/posts/${postId}`}
              className="rounded-md px-2 py-1 text-xs font-bold text-[#1877f2] hover:bg-[#e7f3ff]"
            >
              View details
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

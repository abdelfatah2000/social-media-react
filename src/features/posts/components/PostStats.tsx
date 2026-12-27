import { LuRepeat2, LuThumbsUp } from "react-icons/lu";

interface PostStatsProps {
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
}

export default function PostStats({
  likesCount,
  commentsCount,
  sharesCount,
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
        </div>
      </div>
    </div>
  );
}

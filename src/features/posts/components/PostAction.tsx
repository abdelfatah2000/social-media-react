import { LuMessageCircle, LuThumbsUp, LuShare2 } from "react-icons/lu";
interface PostActionProps {
  isCommentsOpen: boolean;
  onCommentClick: () => void;
}
export default function PostAction({
  isCommentsOpen,
  onCommentClick,
}: PostActionProps) {
  return (
    <div className="grid grid-cols-3 gap-1 p-1">
      <button className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100">
        <LuThumbsUp />
        <span>Like</span>
      </button>
      <button
        className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100"
        onClick={onCommentClick}
        aria-expanded={isCommentsOpen}
      >
        <LuMessageCircle />
        <span>Comment</span>
      </button>
      <button className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100">
        <LuShare2 />
        <span>Share</span>
      </button>
    </div>
  );
}

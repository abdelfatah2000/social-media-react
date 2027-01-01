import { LuMessageCircle, LuThumbsUp, LuShare2 } from "react-icons/lu";
import useToggleLike from "../hooks/useToggleLike";
interface PostActionProps {
  isCommentsOpen: boolean;
  onCommentClick: () => void;
  isLiked: boolean;
  postId: string;
}
export default function PostAction({
  isCommentsOpen,
  onCommentClick,
  isLiked,
  postId,
}: PostActionProps) {
  const baseBtn =
    "cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm";

  const { likePost, isLiking } = useToggleLike(postId);
  return (
    <div className="grid grid-cols-3 gap-1 p-1">
      <button
        className={`${baseBtn} ${
          isLiked
            ? "bg-[#e7f3ff] text-[#1877f2]"
            : "text-slate-600 hover:bg-slate-100"
        }`}
        onClick={(() => likePost())}
        disabled={isLiking}
      >
        <LuThumbsUp />
        <span>Like</span>
      </button>
      <button
        className={`${baseBtn} text-slate-600 hover:bg-slate-100`}
        onClick={onCommentClick}
        aria-expanded={isCommentsOpen}
      >
        <LuMessageCircle />
        <span>Comment</span>
      </button>
      <button className={`${baseBtn} text-slate-600 hover:bg-slate-100`}>
        <LuShare2 />
        <span>Share</span>
      </button>
    </div>
  );
}

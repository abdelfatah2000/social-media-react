import { FaBookmark } from "react-icons/fa";
import { LuMessageCircle, LuThumbsUp, LuShare2, LuBookmark } from "react-icons/lu";

export default function PostAction() {
  return (
    <div className="grid grid-cols-4 gap-1 p-1">
      <button className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100">
        <LuThumbsUp />
        <span>Like</span>
      </button>
      <button className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100">
        <LuMessageCircle />
        <span>Comment</span>
      </button>
      <button className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100">
        <LuShare2 />
        <span>Share</span>
      </button>
      <button
        type="button"
        // onClick={onToggleBookmark}
        disabled={false}
        aria-pressed={false}
        aria-label={false ? "Remove from saved" : "Save post"}
        title={false ? "Remove from saved" : "Save post"}
        className={`cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm  ${
          false
            ? "bg-[#e7f3ff] text-[#1877f2] hover:bg-[#d8ebff]"
            : "text-slate-600 hover:bg-slate-100"
        }`}
      >
        {false ? <FaBookmark /> : <LuBookmark />}
        <span>{true ? "Saved" : "Save"}</span>
      </button>
    </div>
  );
}

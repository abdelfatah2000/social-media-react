import { Link } from "react-router-dom";
import type { SuggestedUser, Variant } from "../interfaces/user.interface";
import { LuUserPlus } from "react-icons/lu";

export default function SuggestedUserItem({
  suggestedUser,
  variant,
}: {
  suggestedUser: SuggestedUser;
  variant: Variant;
}) {
  const variants = {
    compact: {
      row: "flex items-center justify-between gap-2",
      avatar: "h-10 w-10 rounded-full object-cover",
    },
    full: {
      avatar: "h-12 w-12 rounded-full object-cover",
      row: "flex items-center justify-between gap-3",
    },
  };
  return (
    <div
      className={`rounded-xl border border-slate-200 ${variant === "full" ? "p-3" : "p-2.5"}`}
    >
      <div className={variants[variant].row}>
        <Link
          to={"/feed"}
          className="flex min-w-0 items-center gap-2 rounded-lg px-1 py-1 text-left transition hover:bg-slate-50"
        >
          <img
            src={suggestedUser.photo}
            alt={suggestedUser.name}
            className={variants[variant].avatar}
          />
          <div className="min-w-0">
            <div className="truncate text-sm font-bold text-slate-900 hover:underline">
              {suggestedUser.name}
            </div>
            <div className="truncate text-xs text-slate-500">
              @{suggestedUser.username}
            </div>
          </div>
        </Link>
        <button className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 bg-[#e7f3ff] text-[#1877f2] hover:bg-[#d8ebff]">
          <LuUserPlus />
          Follow
        </button>
      </div>
      <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
        {!!suggestedUser.followersCount && (
          <span className="rounded-full bg-slate-100 px-2 py-0.5">
            {suggestedUser.followersCount} followers
          </span>
        )}
        {!!suggestedUser.mutualFollowersCount && (
          <span className="rounded-full bg-[#edf4ff] px-2 py-0.5 text-[#1877f2]">
            {suggestedUser.mutualFollowersCount} mutual
          </span>
        )}
      </div>
    </div>
  );
}

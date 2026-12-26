import type { PostUser, Privacy } from "../interfaces/post.interface";
import { Link } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import { LuEarth, LuLock, LuUsers } from "react-icons/lu";

interface PostHeaderProps {
  user: PostUser;
  createdAt: string;
  privacy: Privacy;
}

const privacyState = {
  public: { icon: <LuEarth />, title: "Public" },
  following: { icon: <LuUsers />, title: "Followers" },
  only_me: { icon: <LuLock />, title: "Only me" },
};
export default function PostHeader({
  user,
  privacy,
  createdAt,
}: PostHeaderProps) {
  const timeAgo = formatDistanceToNow(new Date(createdAt), {
    addSuffix: false,
  });
  return (
    <div className="flex items-center gap-3">
      <img
        alt={`${user.name}`}
        src={`${user.photo}`}
        className="h-11 w-11 rounded-full object-cover"
      />
      <div className="min-w-0 flex-1">
        <Link to={"/feed"}>{user.name}</Link>
        <div className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
          <span>@{user.username}</span>
          <span className="mx-1">.</span>
          <Link
            to={"/feed"}
            className="rounded px-0.5 py-0.5 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 hover:underline"
          >
            {timeAgo}
          </Link>
          <span className="mx-1">·</span>
          <span className="inline-flex items-center gap-1">
            {privacyState[privacy].icon}
            {privacyState[privacy].title}
          </span>
        </div>
      </div>
    </div>
  );
}

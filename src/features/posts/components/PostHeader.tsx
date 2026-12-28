import type { Post, PostUser, Privacy } from "../interfaces/post.interface";
import { Link } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import { LuEarth, LuExternalLink, LuLock, LuUsers } from "react-icons/lu";

interface PostHeaderProps {
  user: PostUser;
  createdAt: string;
  privacy: Privacy;
  sharedPost?: Post;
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
  sharedPost,
}: PostHeaderProps) {
  const timeAgo = formatDistanceToNow(new Date(createdAt), {
    addSuffix: false,
  });
  return (
    <div className="flex items-center gap-3">
      <img
        alt={`${user.name}`}
        src={`${user.photo}`}
        className={`rounded-full object-cover ${sharedPost ? "h-9 w-9" : "h-11 w-11"}`}
      />
      <div className="min-w-0 flex-1">
        <Link to={"/feed"}>{user.name}</Link>
        <div className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
          {user.username && (
            <>
              <span>@{user.username}</span>
              <span className="mx-1">·</span>
            </>
          )}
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
      {sharedPost && (
        <Link
          to={`/posts/${sharedPost._id}`}
          className="ml-auto inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-[#1877f2] hover:bg-[#e7f3ff]"
        >
          Original Post <LuExternalLink />
        </Link>
      )}
    </div>
  );
}

import PostHeader from "./PostHeader";
import type { Post } from "../interfaces/post.interface";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* PostHeader & Body */}
      <div className="p-4">
        <PostHeader
          user={post.user}
          createdAt={post.createdAt}
          privacy={post.privacy}
        />
        {post.body && <div className="mt-3">{post.body}</div>}
        {post.image && (
          <div className="max-h-[620px] overflow-hidden border-y border-slate-200">
            <img
              className="w-full object-cover"
              src={post.image}
              alt={post.body ? post.body : `${post.user.username} post`}
            />
          </div>
        )}
      </div>
    </article>
  );
}

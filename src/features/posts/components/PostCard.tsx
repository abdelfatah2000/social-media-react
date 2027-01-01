import { useState } from "react";
import PostHeader from "./PostHeader";
import type { Post } from "../interfaces/post.interface";
import PostStats from "./PostStats";
import PostAction from "./PostAction";
import TopComment from "../../comments/components/TopComment";
import CommentSection from "../../comments/components/CommentSection";
import useToggleLike from "../hooks/useToggleLike";
import { useAuth } from "../../auth/context/AuthContext";

interface PostCardProps {
  post: Post;
  hideDetails?: boolean;
  showCommentByDefault?: boolean;
}

export default function PostCard({
  post,
  hideDetails,
  showCommentByDefault = false,
}: PostCardProps) {
  const [showComments, setShowComments] = useState(showCommentByDefault);
  const { likePost } = useToggleLike(post._id);
  const { user } = useAuth();

  const isLiked = !!user && post.likes.includes(user._id);

  return (
    <article className="overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* PostHeader & Body */}
      <div className="p-4">
        <PostHeader
          user={post.user}
          createdAt={post.createdAt}
          privacy={post.privacy}
          postUserId={post.user._id}
        />
        {post.body && <div className="mt-3">{post.body}</div>}
      </div>
      {/* Image if post have one */}
      {post.image && !post.sharedPost && (
        <div className="max-h-[620px] overflow-hidden border-y border-slate-200">
          <button
            className="group relative block w-full cursor-pointer"
            type="button"
          >
            <img
              className="w-full object-cover"
              src={post.image}
              alt={post.body ? post.body : `${post.user.name} post`}
            />
            <span className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/10"></span>
          </button>
        </div>
      )}
      {/* Shared post */}
      {post.sharedPost && (
        <div className="mx-4 my-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          <div className="p-3">
            <PostHeader
              user={post.sharedPost.user}
              createdAt={post.sharedPost.createdAt}
              privacy={post.sharedPost.privacy}
              postUserId={post.user._id}
              sharedPost={post.sharedPost}
            />
            {post.sharedPost.body && (
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
                {post.sharedPost.body}
              </p>
            )}
          </div>
          {post.sharedPost.image && (
            <div className="border-t border-slate-200">
              <button
                className="group relative block w-full cursor-pointer"
                type="button"
              >
                <img
                  className="max-h-[560px] w-full object-cover"
                  src={post.sharedPost.image}
                  alt={
                    post.sharedPost.body
                      ? post.sharedPost.body
                      : `${post.sharedPost.user.name} post`
                  }
                />
                <span className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/10"></span>
              </button>
            </div>
          )}
        </div>
      )}
      {post.isShare && !post.sharedPost && (
        <div className="mx-4 my-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
          Original post is unavailable.
        </div>
      )}
      {/* PostStats */}
      <PostStats
        likesCount={post.likesCount}
        commentsCount={post.commentsCount}
        sharesCount={post.sharesCount}
        postId={post._id}
        hideDetails={hideDetails}
      />
      <div className="mx-4 border-t border-slate-200"></div>
      <PostAction
        isCommentsOpen={showComments}
        onCommentClick={() => setShowComments((prev) => !prev)}
        isLiked={isLiked}
        onLikePost={likePost}
      />
      {showComments ? (
        <CommentSection postId={post._id} />
      ) : (
        post.topComment && <TopComment topComment={post.topComment} />
      )}
    </article>
  );
}

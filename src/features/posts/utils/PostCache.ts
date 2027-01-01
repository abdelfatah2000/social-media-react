import type {
  Post,
  PostsResponse,
  SinglePostResponse,
} from "../interfaces/post.interface";

export function togglePostLike(post: Post, userId: string): Post {
  const liked = post.likes.includes(userId);
  return {
    ...post,
    likes: liked
      ? post.likes.filter((id) => id !== userId)
      : [...post.likes, userId],
    likesCount: liked ? post.likesCount - 1 : post.likesCount + 1,
  };
}

type PostCache = PostsResponse | SinglePostResponse;

export function editPostCache<T extends PostCache>(
  old: T | undefined,
  postId: string,
  update: (post: Post) => Post,
): T | undefined {
  if (!old?.data) return old;

  if (Array.isArray((old.data as PostsResponse["data"]).posts)) {
    const { posts } = old.data as PostsResponse["data"];
    return {
      ...old,
      data: {
        ...old.data,
        posts: posts.map((p) => (p._id === postId ? update(p) : p)),
      },
    };
  }

  const { post } = old.data as SinglePostResponse["data"];
  if (post?._id === postId) {
    return { ...old, data: { ...old.data, post: update(post) } };
  }

  return old;
}

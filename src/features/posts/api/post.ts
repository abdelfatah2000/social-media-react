import api from "../../../config/axios";
import type {
  FeedParams,
  PostsResponse,
  SinglePostResponse,
} from "../interfaces/post.interface";

export async function getFeedPosts(only: FeedParams): Promise<PostsResponse> {
  const { data } = await api.get<PostsResponse>("posts/feed/", {
    params: { only },
  });
  return data;
}

export async function getPostById(postId: string): Promise<SinglePostResponse> {
  const { data } = await api.get<SinglePostResponse>(`posts/${postId}`);
  return data;
}

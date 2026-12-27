import api from "../../../config/axios";
import type {
  PostsResponse,
  SinglePostResponse,
} from "../interfaces/post.interface";

const token = localStorage.getItem("token");

export async function getFeedPosts(): Promise<PostsResponse> {
  const { data } = await api.get<PostsResponse>("posts/feed/", {
    headers: { token },
  });
  return data;
}

export async function getPostById(postId: string): Promise<SinglePostResponse> {
  const { data } = await api.get<SinglePostResponse>(`posts/${postId}`, {
    headers: { token },
  });
  return data;
}

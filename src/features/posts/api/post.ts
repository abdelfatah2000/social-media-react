import api from "../../../config/axios";
import type { PostsResponse } from "../interfaces/post.interface";

export async function getFeedPosts(): Promise<PostsResponse> {
  const token = localStorage.getItem("token");
  const { data } = await api.get<PostsResponse>("posts/feed/", {
    headers: { token },
  });
  return data;
}

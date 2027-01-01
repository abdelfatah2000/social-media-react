import api from "../../../config/axios";
import type { ToggleLikeResposne } from "../interfaces/likes.interface";

export async function toggleLike(postId: string): Promise<ToggleLikeResposne> {
  const { data } = await api.put<ToggleLikeResposne>(`posts/${postId}/like`);
  return data;
}

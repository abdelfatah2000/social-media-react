import api from "../../../config/axios";
import type { CommentsResposne } from "../interfaces/commnet.interface";

export async function getComments(
  postId: string,
  page: number,
): Promise<CommentsResposne> {
  const { data } = await api.get<CommentsResposne>(`posts/${postId}/comments`, {
    params: { page, limit: 5 },
  });
  return data;
}

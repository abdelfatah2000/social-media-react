import api from "../../../config/axios";
import type {
  CommentsResposne,
  CreateCommentReponse,
} from "../interfaces/comment.interface";

export async function getComments(
  postId: string,
  page: number,
): Promise<CommentsResposne> {
  const { data } = await api.get<CommentsResposne>(`posts/${postId}/comments`, {
    params: { page, limit: 5 },
  });
  return data;
}

export async function addComment(
  postId: string,
  content: string,
): Promise<CreateCommentReponse> {
  const { data } = await api.post<CreateCommentReponse>(
    `posts/${postId}/comments`,
    {
      content: content,
    },
  );
  return data;
}

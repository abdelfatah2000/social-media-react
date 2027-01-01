import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addComment } from "../api/comments.api";

export default function useAddComment(postId: string, content: string) {
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: () => addComment(postId, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["comments", postId] });
    },
  });
  return { addComment: mutate, isCommenting: isPending };
}

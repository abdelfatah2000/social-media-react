import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toggleLike } from "../api/likes.api";

export default function useToggleLike(postId: string) {
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: () => toggleLike(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
  return { likePost: mutate };
}

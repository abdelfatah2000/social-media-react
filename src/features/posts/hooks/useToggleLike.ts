import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toggleLike } from "../api/likes.api";
import { editPostCache, togglePostLike } from "../utils/PostCache";
import { useAuth } from "../../auth/context/AuthContext";
import type {
  PostsResponse,
  SinglePostResponse,
} from "../interfaces/post.interface";

export default function useToggleLike(postId: string) {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const { mutate, isPending } = useMutation({
    mutationFn: () => toggleLike(postId),
    // this will be used if we will wait for the server response and don't do optimistic update
    // onSuccess: () => {
    //   queryClient.invalidateQueries({ queryKey: ["posts"] }); // to refresh the cached posts
    // },

    // serialize clicks on the same post; different posts still run in parallel
    scope: { id: `like-${postId}` },
    onMutate: async () => {
      if (!user) return;
      await queryClient.cancelQueries({ queryKey: ["posts"] });

      const previous = queryClient.getQueriesData({ queryKey: ["posts"] });

      queryClient.setQueriesData<PostsResponse | SinglePostResponse>(
        { queryKey: ["posts"] },
        (old) => editPostCache(old, postId, (p) => togglePostLike(p, user._id)),
      );

      return { previous };
    },
    // if any error return to previous data that we return in onMutate
    onError: (_err, _vars, context) => {
      context?.previous.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });
    },
    // after all of that refetch that data but we will depend on selteTime 
    // onSettled: () => {
    //   queryClient.invalidateQueries({ queryKey: ["posts"] });
    // },
  });
  return { likePost: mutate, isLiking: isPending };
}

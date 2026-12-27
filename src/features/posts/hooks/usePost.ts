import { useQuery } from "@tanstack/react-query";
import { getPostById } from "../api/post";

export default function usePost(postId: string | undefined) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["posts", postId],
    queryFn: () => getPostById(postId!),
    enabled: !!postId,
  });
  return { post: data?.data.post, isLoading, error };
}

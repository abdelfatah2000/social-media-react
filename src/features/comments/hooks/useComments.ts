import { useQuery } from "@tanstack/react-query";
import { getComments } from "../api/comments.api";

export default function useComments(postId: string, page: number) {
  const { data, isLoading } = useQuery({
    queryFn: () => getComments(postId, page),
    queryKey: ["comments", postId, page],
  });

  return { comments: data?.data.comments ?? [], isLoading, hasNextPage: data?.meta.pagination.nextPage };
}

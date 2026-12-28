import { getFeedPosts } from "../api/post";
import { useQuery } from "@tanstack/react-query";
import type { FeedParams } from "../interfaces/post.interface";

export function usePosts(only: FeedParams) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["posts", "list", only],
    queryFn: () => getFeedPosts(only),
  });

  return { posts: data?.data.posts ?? [], isLoading, error, refetch };
}

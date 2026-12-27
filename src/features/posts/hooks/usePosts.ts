import { getFeedPosts } from "../api/post";
import { useQuery } from "@tanstack/react-query";

export function usePosts() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["posts", "feed"],
    queryFn: getFeedPosts,
  });

  return { posts: data?.data.posts ?? [], isLoading, error, refetch };
}

import { useQuery } from "@tanstack/react-query";
import getSuggestedUsers from "../api/users.api";

export function useSuggestedUsers(limit: number) {
  const { data, isLoading } = useQuery({
    queryKey: ["users", "suggested", limit],
    queryFn: () => getSuggestedUsers(limit),
  });

  return { users: data?.data.suggestions ?? [], isLoading };
}

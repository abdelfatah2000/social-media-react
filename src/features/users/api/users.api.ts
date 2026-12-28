import api from "../../../config/axios";
import type { SuggestedUsersResposne } from "../interfaces/user.interface";

export default async function getSuggestedUsers(
  limit: number,
): Promise<SuggestedUsersResposne> {
  const { data } = await api.get<SuggestedUsersResposne>("users/suggestions", {
    params: { limit },
  });
  return data;
}

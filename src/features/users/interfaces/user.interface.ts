import type { GetAllResponse } from "../../../interfaces/api.interface";

export interface SuggestedUser {
  _id: string;
  name: string;
  username: string;
  photo: string;
  mutualFollowersCount: number;
  followersCount: number;
}

export type SuggestedUsersResposne = GetAllResponse<SuggestedUser> & {
  data: {
    suggestions: SuggestedUser[];
  };
};

export type Variant = 'full' | 'compact';
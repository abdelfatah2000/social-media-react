import type {
  GetAllResponse,
  GetOneResponse,
  Pagination,
} from "../../../interfaces/api.interface";
export type Privacy = "public" | "following" | "only_me";
export type FeedParams = "me" | "following" | "all";

export interface PostUser {
  _id: string;
  name: string;
  username?: string;
  photo: string;
}

export interface TopComment {
  _id: string;
  content: string;
  commentCreator: PostUser;
  post: string;
  parentComment: string | null;
  likes: string[];
  createdAt: string;
}

export interface Post {
  _id: string;
  body?: string;
  image?: string;
  privacy: Privacy;
  user: PostUser;
  sharedPost: Post | null;
  likes: string[];
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  topComment: TopComment | null;
  isShare: boolean;
  id: string;
  bookmarked: string;
  createdAt: string;
}

export type PostsResponse = GetAllResponse<Post> & {
  data: {
    posts: Post[];
  };
};

export type SinglePostResponse = GetOneResponse<Post> & {
  data: {
    post: Post;
  };
};

import type { GetAllResponse } from "../../../interfaces/api.interface";
import type { PostUser } from "../../posts/interfaces/post.interface";

export interface commentCreator extends PostUser {
  followersCount?: number;
  followingCount?: number;
  bookmarksCount?: number;
  id?: string;
}

export interface TopComment {
  _id: string;
  content?: string;
  image?: string;
  commentCreator: commentCreator;
  post: string;
  parentComment: string | null;
  likes: string[];
  createdAt: string;
}

export interface Comment extends TopComment {
  repliesCount: number;
  image: string;
}

export type CommentsResposne = GetAllResponse<Comment> & {
  data: {
    comments: Comment[];
  };
};

export interface CreateCommentReponse extends TopComment {
  likesCount: number;
  isReply: boolean;
  id: string;
}

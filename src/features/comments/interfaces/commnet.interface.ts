import type { GetAllResponse } from "../../../interfaces/api.interface";
import type { PostUser } from "../../posts/interfaces/post.interface";

export interface TopComment {
  _id: string;
  content: string;
  commentCreator: PostUser;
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

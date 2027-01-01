import type { Post } from "./post.interface";

export interface ToggleLikeResposne {
  success: boolean;
  message: string;
  data: {
    liked: boolean;
    likesCount: number;
    post: Post;
  };
}

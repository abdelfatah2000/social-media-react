import { useEffect, useState } from "react";
import type { Post } from "../interfaces/post.interface";
import { getFeedPosts } from "../api/post";
import { toast } from "@heroui/react";
import axios from "axios";

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const fetchFeed = async () => {
    try {
      setIsLoading(true);
      const res = await getFeedPosts();
      setPosts(res.data.posts);
    } catch (error) {
      let msg = "Something went wrong. Please try again.";

      if (axios.isAxiosError(error)) {
        msg = error.response?.data.message;
      }
      console.error("err", error);
      toast.danger(msg);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchFeed();
  }, []);

  return { posts, isLoading, refetch: fetchFeed };
}

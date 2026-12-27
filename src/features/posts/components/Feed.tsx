import Sidebar from "../../sidebar/components/Sidebar";
import { usePosts } from "../hooks/usePosts";
import CreatePost from "./CreatePost";
import PostCard from "./PostCard";
import LoadingSpinner from "../../../components/ui/LoadingSpinner";
import PostCardSkeleton from "./PostCardSkeleton";

export default function Feed() {
  const { posts, isLoading } = usePosts();
  return (
    <div className="grid gap-4 xl:grid-cols-[240px_minmax(0,1fr)_300px]">
      <Sidebar />
      <section className="space-y-4">
        <CreatePost />
        {isLoading ? (
          <div className="space-y-4">
            <PostCardSkeleton />
            <PostCardSkeleton />
            <PostCardSkeleton />
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

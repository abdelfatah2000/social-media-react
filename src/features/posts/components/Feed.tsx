import Sidebar from "../../sidebar/components/Sidebar";
import { usePosts } from "../hooks/usePosts";
import CreatePost from "./CreatePost";
import PostCard from "./PostCard";

export default function Feed() {
  const { posts } = usePosts();

  return (
    <div className="grid gap-4 xl:grid-cols-[240px_minmax(0,1fr)_300px]">
      <Sidebar />
      <section className="space-y-4">
        <CreatePost />
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post._id} post={post}></PostCard>
          ))}
        </div>
      </section>
    </div>
  );
}

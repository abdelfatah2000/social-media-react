import { Outlet } from "react-router-dom";
import CreatePost from "../../features/posts/components/CreatePost";
import Sidebar from "../../features/sidebar/components/Sidebar";
import SuggestedUsersSlide from "../../features/users/components/SuggestedUsersSlide";

export default function FeedLayout() {
  return (
    <>
      <div className="grid gap-4 xl:grid-cols-[240px_minmax(0,1fr)_300px]">
        <Sidebar />
        <section className="space-y-4">
          <CreatePost />
          <div className="space-y-4">
            <Outlet />
          </div>
        </section>
        <SuggestedUsersSlide />
      </div>
    </>
  );
}

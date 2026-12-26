import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      <Navbar />
      <div className="mx-auto max-w-7xl px-3 py-3.5">
        <Outlet />
      </div>
    </div>
  );
}

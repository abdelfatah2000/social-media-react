import { LuNewspaper, LuSparkles, LuEarth } from "react-icons/lu";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="hidden h-fit space-y-3 xl:sticky xl:top-[84px] xl:block">
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        {/* <button
          className={`flex w-full items-center gap-3 cursor-pointer rounded-xl px-3 py-2 text-left text-sm font-bold transition ${mode === "/feed" ? "bg-[#e7f3ff] text-[#1877f2]" : "text-slate-700 hover:bg-slate-100 bg-slate-50"}`}
        >
          <LuNewspaper color="#c1877f2" />
          Feed
        </button>
        <button className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold transition text-slate-700 hover:bg-slate-100 bg-slate-50">
          <RiSparkling2Line color="#c1877f2" />
          My Posts
        </button>
        <button className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold transition text-slate-700 hover:bg-slate-100 bg-slate-50">
          <FaEarthAfrica color="#c1877f2" />
          Community
        </button>
        <button className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold transition text-slate-700 hover:bg-slate-100 bg-slate-50">
          <CiBookmark color="#c1877f2" />
          Saved
        </button> */}
        <NavLink
          to="/feed"
          className={({ isActive }) =>
            `flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-bold transition ${
              isActive
                ? "bg-[#e7f3ff] text-[#1877f2]"
                : "text-slate-700 hover:bg-slate-100 bg-slate-50"
            }`
          }
        >
          <LuNewspaper />
          Feed
        </NavLink>

        <NavLink
          to="/my-posts"
          className={({ isActive }) =>
            `flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-bold transition ${
              isActive
                ? "bg-[#e7f3ff] text-[#1877f2]"
                : "text-slate-700 hover:bg-slate-100 bg-slate-50"
            }`
          }
        >
          <LuSparkles color="#c1877f2" />
          My Posts
        </NavLink>

                <NavLink
          to="/community"
          className={({ isActive }) =>
            `flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-bold transition ${
              isActive
                ? "bg-[#e7f3ff] text-[#1877f2]"
                : "text-slate-700 hover:bg-slate-100 bg-slate-50"
            }`
          }
        >
          <LuEarth color="#c1877f2" />
          Community
        </NavLink>
      </div>
    </aside>
  );
}

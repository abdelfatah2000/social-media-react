import { LuEarth, LuSend } from "react-icons/lu";

import { useAuth } from "../../auth/context/AuthContext";
import { Button } from "@heroui/react";

export default function CreatePost() {
  const { user } = useAuth();
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-start gap-3">
        <img
          src={user?.photo}
          alt={user?.name}
          className="h-11 w-11 rounded-full object-cover"
        />
        <div className="flex-1">
          <p className="text-base font-extrabold text-slate-900">
            {user?.name}
          </p>
          <div className="mt-1 inline-flex items-center gap-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
            <LuEarth />
            <select className="bg-transparent outline-none">
              <option value="public">Public</option>
              <option value="following">Followers</option>
              <option value="only_me">Only me</option>
            </select>
          </div>
        </div>
      </div>
      <div className="relative">
        <textarea
          rows={4}
          placeholder={`What's on your mind, ${user?.name.split(" ")[0]}?`}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[17px] leading-relaxed text-slate-800 outline-none transition focus:border-[#1877f2] focus:bg-white"
        ></textarea>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
        <div className="relative flex items-center gap-2">
          <label
            htmlFor=""
            className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
          ></label>
        </div>
        <div className="flex items-center gap-3">
          <Button className="flex items-center gap-2 rounded-lg bg-[#1877f2] px-5 py-2 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#166fe5] disabled:opacity-60">
            Post <LuSend />
          </Button>
        </div>
      </div>
    </div>
  );
}

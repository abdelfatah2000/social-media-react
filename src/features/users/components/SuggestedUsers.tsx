import { LuArrowLeft, LuUsers } from "react-icons/lu";
import { Link } from "react-router-dom";
import { useSuggestedUsers } from "../hooks/useSuggestedUsers";
import SuggestedUserSkeleton from "./SuggestedUserSkeleton";
import SuggestedUserItem from "./SuggestedUserItem";

export default function SuggestedUsers() {
  const { users, isLoading } = useSuggestedUsers(20);

  return (
    <main className="min-w-0">
      <div className="mx-auto max-w-4xl space-y-4">
        <Link
          to={"/feed"}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
        >
          <LuArrowLeft />
          Back to feed
        </Link>
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <LuUsers color="#1877f2" />
              <h1 className="text-xl font-extrabold text-slate-900">
                All Suggested Friends
              </h1>
            </div>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
              {users.length}
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {isLoading
              ? Array.from({ length: 20 }).map((_, index) => (
                  <SuggestedUserSkeleton key={index} />
                ))
              : users.map((user) => (
                  <SuggestedUserItem
                    key={user._id}
                    suggestedUser={user}
                    variant="full"
                  />
                ))}
          </div>
        </section>
      </div>
    </main>
  );
}

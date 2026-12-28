import { LuSearch, LuUsers } from "react-icons/lu";
import type { SuggestedUser } from "../interfaces/user.interface";
import { SearchField } from "@heroui/react";
import { Link } from "react-router-dom";
import SuggestedUserItem from "./SuggestedUserItem";
import { useSuggestedUsers } from "../hook/useSuggestedUsers";
import SuggestedUserSkeleton from "./SuggestedUserSkeleton";

export default function SuggestedUsersSlide() {
  const { data, isLoading } = useSuggestedUsers(5);
  return (
    <aside className="hidden h-fit xl:sticky xl:top-[84px] xl:block">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <LuUsers color="#1877f2" />
            <h3 className="text-base font-extrabold text-slate-900">
              Suggested Friends
            </h3>
          </div>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
            {data?.data.suggestions.length}
          </span>
        </div>
        <div className="mb-3">
          <SearchField
            fullWidth
            aria-label="Search friends"
            variant="secondary"
          >
            <SearchField.Group className="rounded-xl border border-slate-200 bg-slate-50 shadow-none focus-within:border-[#1877f2] focus-within:bg-white">
              <SearchField.SearchIcon className="text-slate-400">
                <LuSearch size={15} aria-hidden="true" />
              </SearchField.SearchIcon>
              <SearchField.Input
                placeholder="Search friends..."
                className="text-sm text-slate-700"
              />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
        </div>
        <div className="space-y-3">
          {isLoading
            ? Array.from({ length: 5 }).map((_, index) => (
                <SuggestedUserSkeleton key={index} />
              ))
            : data?.data.suggestions &&
              data?.data.suggestions.map((user) => (
                <SuggestedUserItem suggestedUser={user} variant="compact" />
              ))}
        </div>
        <Link
          to={"/feed"}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
        >
          View More
        </Link>
      </div>
    </aside>
  );
}

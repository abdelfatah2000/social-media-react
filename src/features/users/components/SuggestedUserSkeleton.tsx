import type { Variant } from "../interfaces/user.interface";

const variants = {
  compact: { padding: "p-2.5", gap: "gap-2", avatar: "h-10 w-10" },
  full: { padding: "p-3", gap: "gap-3", avatar: "h-12 w-12" },
};

export default function SuggestedUserSkeleton({
  variant = "compact",
}: {
  variant?: Variant;
}) {
  const s = variants[variant];

  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl border border-slate-200 ${s.padding}`}
    >
      <div className={`flex items-center justify-between ${s.gap}`}>
        <div className="flex min-w-0 items-center gap-2 px-1 py-1">
          <div className={`shrink-0 rounded-full bg-slate-200 ${s.avatar}`} />
          <div className="min-w-0 space-y-1.5">
            <div className="h-3.5 w-24 rounded bg-slate-200" />
            <div className="h-3 w-16 rounded bg-slate-200" />
          </div>
        </div>
        <div className="h-7 w-20 shrink-0 rounded-full bg-slate-200" />
      </div>

      <div className="mt-2 flex items-center gap-2">
        <div className="h-4 w-20 rounded-full bg-slate-200" />
        <div className="h-4 w-16 rounded-full bg-slate-200" />
      </div>
    </div>
  );
}

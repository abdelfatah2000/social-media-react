// src/features/posts/components/PostCardSkeleton.tsx

export default function PostCardSkeleton() {
  return (
    <article className="animate-pulse rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-full bg-slate-200" />
        <div className="flex-1 space-y-2">
          <div className="h-3.5 w-32 rounded bg-slate-200" />
          <div className="h-3 w-48 rounded bg-slate-200" />
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <div className="h-3 w-full rounded bg-slate-200" />
        <div className="h-3 w-3/4 rounded bg-slate-200" />
      </div>
      <div className="mt-3 h-52 w-full rounded-lg bg-slate-200" />

      <div className="mt-3 flex justify-between">
        <div className="h-3 w-20 rounded bg-slate-200" />
        <div className="h-3 w-32 rounded bg-slate-200" />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3">
        <div className="mx-auto h-3 w-12 rounded bg-slate-200" />
        <div className="mx-auto h-3 w-16 rounded bg-slate-200" />
        <div className="mx-auto h-3 w-12 rounded bg-slate-200" />
      </div>
    </article>
  );
}

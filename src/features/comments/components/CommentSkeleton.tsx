export default function CommentSkeleton() {
  return (
    <div className="flex animate-pulse items-start gap-2">
      <div className="h-8 w-8 shrink-0 rounded-full bg-slate-200" />
      <div className="min-w-0 flex-1 rounded-2xl bg-slate-100 px-3 py-2">
        <div className="h-3 w-24 rounded bg-slate-200" />
        <div className="mt-2 space-y-1.5">
          <div className="h-3 w-full rounded bg-slate-200" />
          <div className="h-3 w-2/3 rounded bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

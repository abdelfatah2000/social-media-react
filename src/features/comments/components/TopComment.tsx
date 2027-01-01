import type { TopComment } from "../interfaces/comment.interface";

export default function TopComment({ topComment }: { topComment: TopComment }) {
  return (
    <div className="mx-4 mb-4 rounded-2xl border border-slate-200 bg-slate-50 p-3">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
        Top Comment
      </p>
      <div className="flex items-start gap-2">
        <img
          src={topComment.commentCreator.photo}
          alt={topComment.commentCreator.name}
          className="h-8 w-8 rounded-full object-cover"
        />
        <div className="min-w-0 flex-1 rounded-2xl bg-white px-3 py-2">
          <p className="truncate text-xs font-bold text-slate-900">
            {topComment.commentCreator.name}
          </p>
          <p className="mt-0.5 whitespace-pre-wrap text-sm text-slate-700">
            {topComment.content}
          </p>
        </div>
      </div>
    </div>
  );
}

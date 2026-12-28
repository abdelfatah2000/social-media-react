export default function CommentCard() {
  return (
    <div className="border-t border-slate-200 bg-[#f7f8fa] px-4 py-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2|">
        <div className="flex items-center gap-2">
          Comment
          {}
        </div>
        <select
          name=""
          id=""
          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 outline-none ring-[#1877f2]/20 focus:border-[#1877f2] focus:bg-white focus:ring-2"
        ></select>
      </div>
      <div className="space-y-2"></div>
    </div>
  );
}

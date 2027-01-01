import { useState } from "react";
import { Button } from "react-aria-components";
import { LuImage, LuSendHorizontal, LuSmile } from "react-icons/lu";
import useAddComment from "../hooks/useAddComment";
interface AddCommentProps {
  name: string;
  photo: string;
  postId: string;
}
export default function AddComment({ name, photo, postId }: AddCommentProps) {
  const [comment, setComment] = useState("");
  const { addComment, isCommenting } = useAddComment(postId);

  const handleSubmit = () => {
    addComment(comment, {
      onSuccess: () => setComment(""),
    });
  };
  return (
    <div className="mt-3">
      <div className="flex items-start gap-2">
        <img
          src={photo}
          alt={name}
          className="h-9 w-9 rounded-full object-cover"
        />
        <div className="w-full rounded-2xl border border-slate-200 bg-[#f0f2f5] px-2.5 py-1.5 focus-within:border-[#c7dafc] focus-within:bg-white">
          <textarea
            rows={1}
            className="max-h-[140px] min-h-[40px] w-full resize-none bg-transparent px-2 py-1.5 text-sm leading-5 outline-none placeholder:text-slate-500"
            placeholder={`Comment as ${name}...`}
            onChange={(e) => setComment(e.target.value)}
            value={comment}
          ></textarea>
          <div className="mt-1 flex items-center justify-between">
            <div className="flex items-center gap-1">
              {/* add image button */}
              <Button className="inline-flex items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-emerald-600">
                <LuImage />
                <input accept="image/*" className="hidden" type="file" />
              </Button>
              {/* emoji picker */}
              <Button className="inline-flex items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-amber-500">
                <LuSmile />
              </Button>
            </div>
            <Button
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-sm transition hover:bg-[#166fe5] disabled:cursor-not-allowed disabled:bg-[#9ec5ff] disabled:opacity-100"
              onClick={handleSubmit}
              isDisabled={isCommenting || !comment.trim()}
            >
              <LuSendHorizontal />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

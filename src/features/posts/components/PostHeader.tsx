import { useState, type Key, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import {
  LuBookmark,
  LuCheck,
  LuChevronDown,
  LuEarth,
  LuEllipsis,
  LuExternalLink,
  LuLock,
  LuPencil,
  LuTrash2,
  LuUsers,
} from "react-icons/lu";
import { Dropdown } from "@heroui/react";

import { useAuth } from "../../auth/context/AuthContext";
import type { Post, PostUser, Privacy } from "../interfaces/post.interface";

{
  /* Types */
}

interface PostHeaderProps {
  user: PostUser;
  createdAt: string;
  privacy: Privacy;
  postUserId: string;
  sharedPost?: Post;
}

interface MenuAction {
  id: string;
  label: string;
  icon: ReactNode;
  tone: "default" | "danger";
  ownerOnly: boolean;
}

const PRIVACY_STATE: Record<Privacy, { icon: ReactNode; title: string }> = {
  public: { icon: <LuEarth />, title: "Public" },
  following: { icon: <LuUsers />, title: "Followers" },
  only_me: { icon: <LuLock />, title: "Only me" },
};

const PRIVACY_OPTIONS = Object.entries(PRIVACY_STATE) as [
  Privacy,
  { icon: ReactNode; title: string },
][];
const MENU_ACTIONS: MenuAction[] = [
  {
    id: "save",
    label: "Save post",
    icon: <LuBookmark size={15} aria-hidden="true" />,
    tone: "default",
    ownerOnly: false,
  },
  {
    id: "edit",
    label: "Edit post",
    icon: <LuPencil size={15} aria-hidden="true" />,
    tone: "default",
    ownerOnly: true,
  },
  {
    id: "delete",
    label: "Delete post",
    icon: <LuTrash2 size={15} aria-hidden="true" />,
    tone: "danger",
    ownerOnly: true,
  },
];

const MENU_ITEM_BASE =
  "flex w-full cursor-pointer items-center gap-2.5 rounded-lg bg-transparent px-3 py-2 text-left text-sm font-semibold transition-colors outline-none";

const PRIVACY_ITEM_CLASS =
  "flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50";

const MENU_ITEM_TONE: Record<MenuAction["tone"], string> = {
  default: "text-slate-700 hover:bg-slate-100 hover:text-slate-900",
  danger: "text-rose-600 hover:bg-rose-50 hover:text-rose-700",
};

function PrivacyBadge({
  privacy,
  editable,
}: {
  privacy: Privacy;
  editable: boolean;
}) {
  const [current, setCurrent] = useState<Privacy>(privacy);

  if (!editable) {
    return (
      <span className="inline-flex items-center gap-1">
        {PRIVACY_STATE[privacy].icon}
        {PRIVACY_STATE[privacy].title}
      </span>
    );
  }

  return (
    <span className="relative inline-flex items-center">
      <Dropdown>
        <Dropdown.Trigger
          aria-label={`Post privacy: ${PRIVACY_STATE[current].title}. Change privacy`}
          className="inline-flex cursor-pointer items-center gap-1 rounded-md px-1 py-0.5 outline-none transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {PRIVACY_STATE[current].icon}
          {PRIVACY_STATE[current].title}
          <LuChevronDown size={12} aria-hidden="true" />
        </Dropdown.Trigger>

        <Dropdown.Popover
          placement="bottom start"
          offset={8}
          className="w-40 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-lg"
        >
          <Dropdown.Menu
            aria-label="Change post privacy"
            onAction={(key) => setCurrent(key as Privacy)}
            className="gap-0 p-0 outline-none"
          >
            {PRIVACY_OPTIONS.map(([key, option]) => (
              <Dropdown.Item
                key={key}
                id={key}
                textValue={option.title}
                className={`${PRIVACY_ITEM_CLASS} ${MENU_ITEM_TONE.default}`}
              >
                {option.icon}
                {option.title}
                {key === current && (
                  <LuCheck size={14} className="ml-auto" aria-hidden="true" />
                )}
              </Dropdown.Item>
            ))}
          </Dropdown.Menu>
        </Dropdown.Popover>
      </Dropdown>
    </span>
  );
}
function PostActionsMenu({ isOwner }: { isOwner: boolean }) {
  const handleAction = (key: Key) => {
    console.log("Selected action:", key);
  };

  const actions = MENU_ACTIONS.filter((action) => isOwner || !action.ownerOnly);

  return (
    <div className="relative">
      <Dropdown>
        <Dropdown.Trigger
          aria-label="Post actions"
          className="rounded-full p-1.5 text-slate-500 transition-colors outline-none hover:bg-slate-100 hover:text-slate-700"
        >
          <LuEllipsis size={18} aria-hidden="true" />
        </Dropdown.Trigger>

        <Dropdown.Popover
          placement="bottom end"
          offset={8}
          className="w-44 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-lg"
        >
          <Dropdown.Menu
            aria-label="Post actions menu"
            onAction={handleAction}
            className="gap-0 p-0 outline-none"
          >
            {actions.map((action) => (
              <Dropdown.Item
                key={action.id}
                id={action.id}
                textValue={action.label}
                className={`${MENU_ITEM_BASE} ${MENU_ITEM_TONE[action.tone]}`}
              >
                {action.icon}
                {action.label}
              </Dropdown.Item>
            ))}
          </Dropdown.Menu>
        </Dropdown.Popover>
      </Dropdown>
    </div>
  );
}

function PostMeta({
  user,
  privacy,
  timeAgo,
  canEditPrivacy,
}: {
  user: PostUser;
  privacy: Privacy;
  timeAgo: string;
  canEditPrivacy: boolean;
}) {
  return (
    <div className="min-w-0 flex-1">
      <Link to={"/feed"}>{user.name}</Link>

      <div className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
        {user.username && (
          <>
            <span>@{user.username}</span>
            <span className="mx-1">·</span>
          </>
        )}

        <Link
          to={"/feed"}
          className="rounded px-0.5 py-0.5 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 hover:underline"
        >
          {timeAgo}
        </Link>

        <span className="mx-1">·</span>

        <PrivacyBadge privacy={privacy} editable={canEditPrivacy} />
      </div>
    </div>
  );
}

export default function PostHeader({
  user,
  privacy,
  createdAt,
  sharedPost,
  postUserId,
}: PostHeaderProps) {
  const { user: currentUser } = useAuth();

  const timeAgo = formatDistanceToNow(new Date(createdAt), {
    addSuffix: false,
  });

  const isEmbedded = Boolean(sharedPost);
  const isOwner = currentUser?._id === postUserId;

  return (
    <div className="flex items-center gap-3">
      <img
        alt={`${user.name}`}
        src={`${user.photo}`}
        className={`rounded-full object-cover ${isEmbedded ? "h-9 w-9" : "h-11 w-11"}`}
      />

      <PostMeta
        user={user}
        privacy={privacy}
        timeAgo={timeAgo}
        canEditPrivacy={!isEmbedded && isOwner}
      />

      {!isEmbedded && <PostActionsMenu isOwner={isOwner} />}

      {sharedPost && (
        <Link
          to={`/post/${sharedPost._id}`}
          className="ml-auto inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-[#1877f2] hover:bg-[#e7f3ff]"
        >
          Original Post <LuExternalLink />
        </Link>
      )}
    </div>
  );
}

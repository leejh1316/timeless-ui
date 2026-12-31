import { PostListItem } from "@src/api/schema/community/post";
import { Label } from "@src/components/base/Label";
import { Skeleton } from "@src/components/base/Skeleton";
import clsx from "clsx";
import { Paperclip } from "lucide-react";
import { Link } from "react-router";

interface PostListProps {
  items?: PostListItem[];
  isLoading: boolean;
  isError: boolean;
  getPostPath: (id: string) => string;
  /** 지금 보고 있는 글의 id. 목록에서 이 글을 강조해요. */
  activeId?: string;
  emptyMessage: string;
  errorMessage: string;
}
const PostList = ({ items = [], isLoading, isError, getPostPath, activeId, emptyMessage, errorMessage }: PostListProps) => {
  if (isLoading) {
    return (
      <div className="space-y-1">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="space-y-2 p-3">
            <Skeleton className="h-5 w-3/4 rounded-md" />
            <Skeleton className="h-4 w-1/3 rounded-md" />
          </div>
        ))}
      </div>
    );
  }
  if (isError) return <p className="py-16 text-center text-sm text-gray-500">{errorMessage}</p>;
  if (items.length === 0) return <p className="py-16 text-center text-sm text-gray-500">{emptyMessage}</p>;

  return (
    <ul className="flex flex-col">
      {items.map((item) => (
        // 고정글과 일반글에 같은 글이 함께 내려올 수 있어서 고정 여부를 key에 넣어요.
        <li key={`${item.isPinned}-${item.id}`}>
          <Link
            to={getPostPath(item.id)}
            viewTransition
            aria-current={item.id === activeId ? "page" : undefined}
            className={clsx(
              "group block rounded-2xl p-3 transition-all hover:bg-gray-50",
              item.isPinned && "bg-primary-50/40",
              item.id === activeId && "bg-gray-100 hover:bg-gray-100",
            )}
          >
            <div className="flex items-start gap-2">
              {item.isPinned && (
                <Label color="primary" className="mt-0.5 shrink-0">
                  고정
                </Label>
              )}
              <span
                className={clsx(
                  "min-w-0 flex-1 text-sm leading-snug break-words md:text-[15px]",
                  item.isRead ? "font-medium text-gray-700" : "font-semibold text-gray-900",
                )}
              >
                {item.title}
              </span>
              {!item.isRead && (
                <Label color="info" className="mt-0.5 shrink-0">
                  안 읽음
                </Label>
              )}
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-gray-500">
              <span>{item.author}</span>
              <span className="h-2.5 w-px bg-gray-300" />
              <span>{item.regDate.replace(/-/g, ".")}</span>
              <span className="h-2.5 w-px bg-gray-300" />
              <span>조회 {item.views}</span>
              {item.hasFile && (
                <span className="flex items-center gap-1 text-gray-400">
                  <Paperclip size={13} aria-hidden />
                  첨부
                </span>
              )}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default PostList;

import { PostListItem } from "@src/api/schema/community/post";
import { Label } from "@src/components/base/Label";
import { Skeleton } from "@src/components/base/Skeleton";
import { stagger } from "@src/utils/stagger";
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
      <div>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="px-3 py-3.5">
            <Skeleton className="mb-2 h-5 w-3/4" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        ))}
      </div>
    );
  }
  if (isError) return <p className="text-body-2 animate-fade-in px-5 py-16 text-center break-keep text-text-sub">{errorMessage}</p>;
  if (items.length === 0) return <p className="text-body-2 animate-fade-in px-5 py-16 text-center break-keep text-text-sub">{emptyMessage}</p>;

  return (
    <ul>
      {items.map((item, index) => (
        // 고정글과 일반글에 같은 글이 함께 내려올 수 있어서 고정 여부를 key에 넣어요.
        <li key={`${item.isPinned}-${item.id}`} className="animate-rise" style={stagger(Math.min(index, 10))}>
          <Link
            to={getPostPath(item.id)}
            viewTransition
            aria-current={item.id === activeId ? "page" : undefined}
            className={clsx(
              "pressable block rounded-lg px-3 py-3.5 [--press-scale:0.98] hover:bg-bg-light",
              item.id === activeId && "bg-bg-light",
            )}
          >
            <div className="flex items-start gap-2">
              {item.isPinned && <Label color="primary">고정</Label>}
              <span
                className={clsx(
                  "text-body-2 min-w-0 flex-1 break-words",
                  item.isRead ? "font-regular text-text-sub" : "font-semibold text-text-main",
                )}
              >
                {item.title}
              </span>
              {!item.isRead && <span aria-label="안 읽음" className="animate-pop mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-state-error" />}
            </div>
            <div className="text-caption-1 mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-text-info">
              <span>{item.author}</span>
              <span aria-hidden>·</span>
              <span>{item.regDate.replace(/-/g, ".")}</span>
              <span aria-hidden>·</span>
              <span>조회 {item.views}</span>
              {item.hasFile && (
                <span className="flex items-center gap-0.5 text-icon-info">
                  <Paperclip size={12} aria-hidden />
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

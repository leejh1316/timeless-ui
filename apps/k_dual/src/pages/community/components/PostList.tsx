import { PostListItem } from "@src/api/schema/community/post";
import { Skeleton } from "@src/components/base/Skeleton";
import { stagger } from "@src/utils/stagger";
import clsx from "clsx";
import { Paperclip, Pin } from "lucide-react";
import { Link } from "react-router";

interface PostListProps {
  items?: PostListItem[];
  isLoading: boolean;
  isError: boolean;
  getPostPath: (id: string) => string;
  /** 지금 보고 있는 글의 id. 목록에서 이 글을 강조해요. */
  activeId?: string;
  /**
   * true면 왼쪽 날짜 칸을 빼고 날짜를 제목 아래에 적어요. 상세 화면 옆의 좁은 단에 써요.
   * @defaultValue false
   */
  compact?: boolean;
  emptyMessage: string;
  errorMessage: string;
}

/** "2026-12-14"를 월.일과 연도로 나눠요. 형식이 다르면 `day`에 그대로 담아요. */
const splitDate = (regDate: string) => {
  const [year, month, day] = regDate.split(/[-.]/);
  return day ? { day: `${month}.${day}`, year } : { day: regDate, year: "" };
};

/** 왼쪽에 날짜 칸, 오른쪽에 제목과 글 정보를 놓는 게시글 목록. 고정글은 회색 면과 핀 아이콘으로 구분해요. */
const PostList = ({ items = [], isLoading, isError, getPostPath, activeId, compact = false, emptyMessage, errorMessage }: PostListProps) => {
  if (isLoading) {
    return (
      <div>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-3 py-3.5">
            {!compact && <Skeleton className="h-10 w-12 shrink-0" />}
            <div className="min-w-0 flex-1">
              <Skeleton className="mb-2 h-5 w-3/4" />
              <Skeleton className="h-4 w-1/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (isError) return <p className="text-body-2 animate-fade-in px-5 py-16 text-center break-keep text-text-sub">{errorMessage}</p>;
  if (items.length === 0) return <p className="text-body-2 animate-fade-in px-5 py-16 text-center break-keep text-text-sub">{emptyMessage}</p>;

  return (
    <ul className="flex flex-col gap-0.5">
      {items.map((item, index) => {
        const date = splitDate(item.regDate);
        const isActive = item.id === activeId;
        return (
          // 고정글과 일반글에 같은 글이 함께 내려올 수 있어서 고정 여부를 key에 넣어요.
          <li key={`${item.isPinned}-${item.id}`} className="animate-rise" style={stagger(Math.min(index, 10))}>
            <Link
              to={getPostPath(item.id)}
              viewTransition
              aria-current={isActive ? "page" : undefined}
              className={clsx(
                "pressable flex items-center gap-4 rounded-lg px-3 py-3 [--press-scale:0.98] hover:bg-bg-regular",
                (item.isPinned || isActive) && "bg-bg-light",
              )}
            >
              {!compact && (
                <span className="w-12 shrink-0 text-center">
                  <span className="block text-[15px] leading-[1.3] font-semibold text-text-main tabular-nums">{date.day}</span>
                  <span className="text-caption-3 block text-text-info tabular-nums">{date.year}</span>
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="flex items-start gap-1.5">
                  {item.isPinned && <Pin size={14} className="mt-[3px] shrink-0 text-icon-brand" aria-label="고정글" />}
                  <span
                    className={clsx(
                      "text-body-2 min-w-0 break-words",
                      compact && "line-clamp-2",
                      item.isRead ? "font-regular text-text-sub" : "font-semibold text-text-main",
                    )}
                  >
                    {item.title}
                  </span>
                  {!item.isRead && <span aria-label="안 읽음" className="animate-pop mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-state-error" />}
                </span>
                <span className="text-caption-1 mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-text-info">
                  {compact && (
                    <>
                      <span className="tabular-nums">{item.regDate.replace(/-/g, ".")}</span>
                      <span aria-hidden>·</span>
                    </>
                  )}
                  <span>{item.author}</span>
                  <span aria-hidden>·</span>
                  <span>조회 {item.views}</span>
                  {item.hasFile && (
                    <span className="flex items-center gap-0.5 text-icon-info">
                      <Paperclip size={12} aria-hidden />
                      첨부
                    </span>
                  )}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default PostList;

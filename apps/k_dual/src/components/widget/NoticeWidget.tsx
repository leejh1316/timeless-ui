import { toCommunityPath } from "@src/utils/communityPath";
import { stagger } from "@src/utils/stagger";
import clsx from "clsx";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router";

type Notice = {
  link: string;
  title: string;
  regDate: string;
};
interface NoticeListProps {
  noticeList: Notice[];
  /** 앱 경로로 바꿀 수 없는 링크를 눌렀을 때 대신 보낼 목록 경로 */
  viewAllLink: string;
  /** 교과공지를 보여줄 때 넘기는 과목 id. 교과공지 링크를 상세 경로로 바꾸는 데 써요. */
  lmsId?: number | string;
  /** @defaultValue "새 공지사항이 올라오면 여기에 보여드릴게요." */
  emptyMessage?: string;
  /**
   * `inline`은 제목과 날짜를 한 줄에 놓고, `stacked`는 제목을 두 줄까지 보여준 뒤 날짜를 아래에 놓아요. 좁은 단에는 `stacked`를 써요.
   * @defaultValue "inline"
   */
  layout?: "inline" | "stacked";
}

/** 최근 공지를 제목과 날짜 한 줄씩 보여주는 목록. 감싸는 카드와 타이틀은 쓰는 쪽에서 그려요. */
export const NoticeList = ({ noticeList = [], viewAllLink, lmsId, emptyMessage = "새 공지사항이 올라오면 여기에 보여드릴게요.", layout = "inline" }: NoticeListProps) => {
  const isStacked = layout === "stacked";
  if (noticeList.length === 0) return <p className="text-body-2 px-3 py-8 text-center break-keep text-text-sub">{emptyMessage}</p>;
  return (
    <ul>
      {noticeList.map((notice, index) => (
        <li key={notice.link} className="animate-rise" style={stagger(index)}>
          <Link
            to={toCommunityPath(notice.link, lmsId) ?? viewAllLink}
            viewTransition
            className={clsx("pressable flex rounded-lg px-3 py-2.5 [--press-scale:0.98] hover:bg-bg-light", isStacked ? "flex-col gap-1" : "items-baseline gap-3")}
          >
            <span className={clsx("text-body-2 min-w-0 font-medium text-text-main", isStacked ? "line-clamp-2 break-keep" : "flex-1 truncate")}>{notice.title}</span>
            <span className="text-caption-2 shrink-0 text-text-info tabular-nums">{notice.regDate}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

/** 카드 타이틀 오른쪽에 놓는 "전체보기" 링크 */
export const ViewAllLink = ({ to }: { to: string }) => (
  <Link to={to} viewTransition className="pressable flex shrink-0 items-center gap-0.5 text-[13px] font-medium text-text-sub hover:text-text-main">
    전체보기 <ChevronRight size={16} />
  </Link>
);

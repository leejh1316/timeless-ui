import { toCommunityPath } from "@src/utils/communityPath";
import { stagger } from "@src/utils/stagger";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { Card } from "../base/Card";
import { Page } from "../layout/Page";

type Notice = {
  link: string;
  title: string;
  regDate: string;
};
interface NoticeWidgetProps {
  noticeList: Notice[];
  viewAllLink: string;
  /** 교과공지를 보여줄 때 넘기는 과목 id. 교과공지 링크를 상세 경로로 바꾸는 데 써요. */
  lmsId?: number | string;
  /** @defaultValue "공지사항" */
  title?: string;
  /** @defaultValue "새 공지사항이 올라오면 여기에 보여드릴게요." */
  emptyMessage?: string;
}
const NoticeWidget = ({
  noticeList = [],
  viewAllLink,
  lmsId,
  title = "공지사항",
  emptyMessage = "새 공지사항이 올라오면 여기에 보여드릴게요.",
}: NoticeWidgetProps) => {
  return (
    <Page.Section
      title={title}
      action={
        <Link to={viewAllLink} viewTransition className="pressable flex items-center gap-0.5 text-[13px] font-medium text-text-sub hover:text-text-main">
          전체보기 <ChevronRight size={16} />
        </Link>
      }
    >
      <Card.Root className="p-2">
        {noticeList.length === 0 && <p className="text-body-2 px-5 py-10 text-center text-text-sub">{emptyMessage}</p>}
        <ul>
          {noticeList.map((notice, index) => (
            <li key={notice.link} className="animate-rise" style={stagger(index)}>
              <Link
                // 앱 경로로 바꿀 수 없는 링크는 목록으로 보내요.
                to={toCommunityPath(notice.link, lmsId) ?? viewAllLink}
                viewTransition
                className="pressable block rounded-lg px-3 py-3.5 [--press-scale:0.98] hover:bg-bg-light"
              >
                <div className="text-body-2 line-clamp-2 font-medium break-keep text-text-main">{notice.title}</div>
                <div className="text-caption-1 mt-1.5 text-text-info">{notice.regDate}</div>
              </Link>
            </li>
          ))}
        </ul>
      </Card.Root>
    </Page.Section>
  );
};

export default NoticeWidget;

import { Card } from "../base/Card";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { toCommunityPath } from "@src/utils/communityPath";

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
  /** @defaultValue "등록된 공지사항이 아직 없어요." */
  emptyMessage?: string;
}
const NoticeWidget = ({ noticeList = [], viewAllLink, lmsId, emptyMessage = "등록된 공지사항이 아직 없어요." }: NoticeWidgetProps) => {
  return (
    <Card.Root className="w-full px-5 py-5 md:px-8 md:py-6">
      <Card.Header className="flex items-center justify-between">
        <Card.Title className="text-lg font-bold text-gray-900">공지사항</Card.Title>
        <Link
          to={viewAllLink}
          viewTransition
          className="flex cursor-pointer items-center text-sm font-medium text-gray-500 transition-colors hover:text-teal-600"
        >
          전체보기 <ArrowRight size={12} className="ml-1" />
        </Link>
      </Card.Header>
      <div className="flex flex-col divide-y divide-gray-100">
        {noticeList.length === 0 && <p className="py-6 text-center text-sm text-gray-500">{emptyMessage}</p>}
        {noticeList.map((notice) => (
          <Link
            key={notice.link}
            // 앱 경로로 바꿀 수 없는 링크는 목록으로 보내요.
            to={toCommunityPath(notice.link, lmsId) ?? viewAllLink}
            viewTransition
            className="hover:text-primary-800 block py-3 text-gray-900 transition-all"
          >
            <div className="text-sm leading-snug transition-colors">{notice.title}</div>
            <span className="mt-1 block text-xs text-gray-400">{notice.regDate}</span>
          </Link>
        ))}
      </div>
    </Card.Root>
  );
};

export default NoticeWidget;

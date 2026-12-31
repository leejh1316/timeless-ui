import { Button } from "@src/components/base/Button";
import { communityPath } from "@src/utils/communityPath";
import clsx from "clsx";
import { BookOpen, LucideIcon, Megaphone } from "lucide-react";
import { useNavigate } from "react-router";

export type CommunityTab = "notice" | "course";

const tabs: { key: CommunityTab; label: string; to: string; Icon: LucideIcon }[] = [
  { key: "notice", label: "전체 공지", to: communityPath.noticeList(), Icon: Megaphone },
  { key: "course", label: "교과 공지", to: communityPath.courseNoticeList(), Icon: BookOpen },
];

/**
 * 전체 공지와 교과 공지를 오가는 메뉴. 메뉴마다 주소가 달라서, 누르면 해당 목록 화면으로 이동해요.
 * 모바일에서는 회색 통 안에 나란히 놓인 세그먼트 버튼이고, PC에서는 왼쪽 단에 세로로 쌓인 메뉴예요.
 */
const CommunityTabs = ({ active }: { active: CommunityTab }) => {
  const navigate = useNavigate();

  return (
    <nav aria-label="커뮤니티 메뉴" className="flex gap-1 rounded-lg bg-bg-regular p-1 md:flex-col md:bg-transparent md:p-0">
      {tabs.map(({ key, label, to, Icon }) => {
        const isActive = key === active;
        return (
          <Button
            key={key}
            aria-current={isActive ? "page" : undefined}
            onClick={() => !isActive && navigate(to, { viewTransition: true })}
            className={clsx(
              "flex h-9 flex-1 items-center justify-center gap-2 rounded-md text-[14px] md:h-11 md:flex-none md:justify-start md:rounded-lg md:px-3",
              isActive
                ? "shadow-10 bg-bg-white font-semibold text-text-main md:bg-bg-black md:text-text-white md:shadow-none"
                : "font-medium text-text-sub hover:text-text-main md:hover:bg-bg-regular",
            )}
          >
            <Icon size={18} strokeWidth={1.5} className="hidden md:block" />
            {label}
          </Button>
        );
      })}
    </nav>
  );
};

export default CommunityTabs;

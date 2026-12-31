import { communityPath } from "@src/utils/communityPath";
import { Tabs } from "@timeless-ui/react";
import { useNavigate } from "react-router";

type CommunityTab = "notice" | "course";

const tabs: { key: CommunityTab; label: string; to: string }[] = [
  { key: "notice", label: "전체 공지", to: communityPath.noticeList() },
  { key: "course", label: "교과 공지", to: communityPath.courseNoticeList() },
];

/** 전체 공지와 교과 공지를 오가는 탭. 탭마다 주소가 달라서, 탭을 누르면 해당 목록 화면으로 이동해요. */
const CommunityTabs = ({ active }: { active: CommunityTab }) => {
  const navigate = useNavigate();

  return (
    <Tabs.Root
      value={active}
      onValueChange={(value) => {
        const next = tabs.find((tab) => tab.key === value);
        if (next && next.key !== active) navigate(next.to);
      }}
    >
      <Tabs.List aria-label="커뮤니티 메뉴" className="relative flex gap-4 border-b border-gray-100 px-5 md:gap-6 md:px-8">
        {tabs.map((tab) => (
          <Tabs.Trigger
            key={tab.key}
            value={tab.key}
            className="data-[active=true]:text-primary-600 cursor-pointer pb-2 text-sm font-semibold text-gray-400 transition-colors hover:text-gray-600"
          >
            {tab.label}
          </Tabs.Trigger>
        ))}
        <Tabs.Indicator className="bg-primary-500 absolute bottom-0 -ml-1 box-content h-0.5 rounded-full px-1 transition-all" />
      </Tabs.List>
    </Tabs.Root>
  );
};

export default CommunityTabs;

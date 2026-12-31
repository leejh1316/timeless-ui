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
        if (next && next.key !== active) navigate(next.to, { viewTransition: true });
      }}
    >
      <Tabs.List aria-label="커뮤니티 메뉴" className="relative flex gap-5 border-b border-line-regular">
        {tabs.map((tab) => (
          <Tabs.Trigger
            key={tab.key}
            value={tab.key}
            className="pressable h-12 cursor-pointer text-[15px] font-medium text-text-info hover:text-text-sub data-[active=true]:font-semibold data-[active=true]:text-text-main"
          >
            {tab.label}
          </Tabs.Trigger>
        ))}
        <Tabs.Indicator className="ease-spring-soft absolute -bottom-px h-0.5 bg-line-black transition-[left,width] duration-500" />
      </Tabs.List>
    </Tabs.Root>
  );
};

export default CommunityTabs;

import { Page } from "@src/components/layout/Page";
import CommunityTabs, { CommunityTab } from "./CommunityTabs";

interface CommunityLayoutProps {
  active: CommunityTab;
  /** 메뉴 아래에 놓는 목록 조건. 전체 공지는 검색, 교과 공지는 과목 선택을 넣어요. */
  filter: React.ReactNode;
  /** 오른쪽 단에 놓는 목록 */
  children: React.ReactNode;
}

/**
 * 커뮤니티 목록 화면의 틀. PC는 왼쪽 단에 타이틀, 메뉴, 목록 조건을 고정해 두고 오른쪽 단에 목록을 둬요.
 * 모바일은 타이틀, 메뉴, 목록 조건, 목록 순서로 쌓여요.
 */
const CommunityLayout = ({ active, filter, children }: CommunityLayoutProps) => (
  <Page.Root>
    <div className="pt-4 md:grid md:grid-cols-[232px_minmax(0,1fr)] md:items-start md:gap-x-6 md:pt-8">
      <aside className="animate-rise md:sticky md:top-24">
        <h1 className="text-headline-4 font-semibold text-text-main">커뮤니티</h1>
        <div className="mt-4">
          <CommunityTabs active={active} />
        </div>
        <div className="mt-4 md:mt-6 md:border-t md:border-line-regular md:pt-6">{filter}</div>
      </aside>
      <div className="animate-rise mt-4 min-w-0 md:mt-0">{children}</div>
    </div>
  </Page.Root>
);

export default CommunityLayout;

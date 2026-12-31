import { UIMatch } from "react-router";

/** 라우트의 `handle`에 넣는 값. GNB와 독 바가 읽어서 화면에 맞는 모양으로 바꿔요. */
export interface RouteHandle {
  /** 독 바와 PC 내비게이션에서 활성화할 메뉴 */
  category: "home" | "learning-log" | "community" | "login";
  /**
   * 메인 탭에서 한 단계 들어간 화면이면 넣어요.
   * 모바일에서 GNB가 뒤로가기와 타이틀로 바뀌고 독 바를 숨겨요.
   */
  sub?: {
    title: string;
    /** 뒤로가기를 누르면 이동할 경로 */
    back: (params: Record<string, string | undefined>) => string;
  };
}

type MenuIconProps = { active: boolean };

// 독 바 아이콘은 활성화일 때 면을 채우고, 비활성화일 때 1.5px 외곽선으로 그려요.
const HomeIcon = ({ active }: MenuIconProps) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M4 10.2 12 3.5l8 6.7V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.8Z"
      fill={active ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M9.75 20.5v-5.25h4.5v5.25" stroke={active ? "var(--color-bg-white)" : "currentColor"} strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

const LogIcon = ({ active }: MenuIconProps) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
    <rect x="4.5" y="3.5" width="15" height="17" rx="2.5" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" />
    <path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4" stroke={active ? "var(--color-bg-white)" : "currentColor"} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const CommunityIcon = ({ active }: MenuIconProps) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M12 4c-4.7 0-8.5 3.2-8.5 7.2 0 2.3 1.3 4.3 3.3 5.6l-.7 3.2 3.6-1.9c.7.2 1.5.3 2.3.3 4.7 0 8.5-3.2 8.5-7.2S16.7 4 12 4Z"
      fill={active ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M8.5 11.2h.01M12 11.2h.01M15.5 11.2h.01" stroke={active ? "var(--color-bg-white)" : "currentColor"} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const MENUS: { category: RouteHandle["category"]; label: string; href: string; Icon: (props: MenuIconProps) => JSX.Element }[] = [
  { category: "home", label: "홈", href: "/", Icon: HomeIcon },
  { category: "learning-log", label: "학습일지", href: "/learning-log", Icon: LogIcon },
  { category: "community", label: "커뮤니티", href: "/community", Icon: CommunityIcon },
];

/** 지금 화면의 라우트 `handle`을 찾아요. 중첩 라우트에서는 가장 안쪽 것을 써요. */
export const findRouteHandle = (matches: UIMatch[]) => {
  const match = [...matches].reverse().find((item) => (item.handle as RouteHandle | undefined)?.category);
  return { handle: match?.handle as RouteHandle | undefined, params: match?.params ?? {} };
};

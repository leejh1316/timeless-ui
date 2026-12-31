import clsx from "clsx";
import { useMemo } from "react";
import { useMatches, useNavigate } from "react-router";
import { Button } from "../base/Button";
import { findRouteHandle, MENUS } from "./navigation";

/** 모바일 하단 독 바(기본 3단, 라벨 포함). 하위 화면에서는 숨겨서 바텀 버튼에 자리를 내줘요. */
const DockBar = () => {
  const navigate = useNavigate();
  const matches = useMatches();
  const { handle } = useMemo(() => findRouteHandle(matches), [matches]);
  const activeIndex = MENUS.findIndex((menu) => menu.category === handle?.category);

  if (handle?.sub) return null;

  return (
    <nav
      aria-label="주 메뉴"
      className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-line-light bg-bg-white [view-transition-name:dock] md:hidden"
    >
      <div className="relative mx-auto flex h-14 max-w-[600px]">
        {/* 선택한 탭 뒤로 미끄러져 들어가는 면이에요. 탭 너비가 모두 같아서 순번만큼 옮겨요. */}
        {activeIndex !== -1 && (
          <span
            aria-hidden
            className="ease-spring pointer-events-none absolute top-1 left-0 flex h-8 justify-center transition-transform duration-300"
            style={{ width: `${100 / MENUS.length}%`, transform: `translateX(${activeIndex * 100}%)` }}
          >
            <span className="h-full w-14 rounded-full bg-bg-regular" />
          </span>
        )}
        {MENUS.map(({ category, label, href, Icon }, index) => {
          const isActive = index === activeIndex;
          return (
            <Button
              key={category}
              aria-current={isActive ? "page" : undefined}
              onClick={() => navigate(href, { viewTransition: true })}
              className="relative flex flex-1 flex-col items-center gap-1 px-2 pt-2 pb-1 [--press-scale:0.9]"
            >
              {/* key를 바꿔서 탭을 고를 때마다 젤리 애니메이션을 다시 재생해요. */}
              <span key={String(isActive)} className={clsx(isActive ? "animate-jelly text-icon-main" : "text-icon-info")}>
                <Icon active={isActive} />
              </span>
              <span className={clsx("text-caption-3", isActive ? "font-semibold text-text-main" : "font-medium text-text-sub")}>{label}</span>
            </Button>
          );
        })}
      </div>
    </nav>
  );
};

export default DockBar;

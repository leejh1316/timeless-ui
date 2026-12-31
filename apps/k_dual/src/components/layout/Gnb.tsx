import { useScrolled } from "@src/hooks/useScrolled";
import clsx from "clsx";
import { ChevronLeft } from "lucide-react";
import { useMemo } from "react";
import { Link, useMatches, useNavigate } from "react-router";
import { Button } from "../base/Button";
import { Navigation } from "../base/Navigation";
import User from "../personal/User";
import { findRouteHandle, MENUS } from "./navigation";

const Logo = () => (
  <Link to="/" viewTransition className="pressable flex shrink-0 items-center gap-1.5" aria-label="K-Dual 홈">
    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-main text-[15px] font-semibold text-text-white">K</span>
    <span className="text-[18px] leading-[1.4] font-semibold text-text-main">K-Dual</span>
  </Link>
);

/**
 * 상단 GNB. 모바일에서 메인 탭은 로고, 하위 화면은 뒤로가기와 타이틀을 보여줘요.
 * PC에서는 항상 로고와 메뉴를 보여주고, 하위 화면의 뒤로가기는 `Page.Header`가 맡아요.
 */
const Gnb = () => {
  const navigate = useNavigate();
  const matches = useMatches();
  const scrolled = useScrolled();
  const { handle, params } = useMemo(() => findRouteHandle(matches), [matches]);
  const activeIndex = MENUS.findIndex((menu) => menu.category === handle?.category);
  const sub = handle?.sub;

  return (
    <header
      className={clsx(
        // 스크롤하기 전에는 화면 배경과 이어지고, 스크롤하면 흰 면과 그림자로 떠요.
        "sticky top-0 z-30 transition-[background-color,box-shadow] duration-300 [view-transition-name:gnb]",
        scrolled ? "shadow-gnb bg-alpha-white-85 backdrop-blur-30" : "bg-bg-light",
      )}
    >
      <div className="px-screen mx-auto flex h-14 w-full max-w-[1144px] items-center md:h-16">
        {sub && (
          <div className="flex min-w-0 flex-1 items-center gap-3 md:hidden">
            <Button
              aria-label="뒤로가기"
              onClick={() => navigate(sub.back(params), { viewTransition: true })}
              className="-ml-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-icon-main hover:bg-bg-regular"
            >
              <ChevronLeft size={24} strokeWidth={1.5} />
            </Button>
            <h1 className="animate-fade-in truncate text-[18px] leading-[1.4] font-medium text-text-main">{sub.title}</h1>
          </div>
        )}

        <div className={clsx("min-w-0 flex-1 items-center gap-10", sub ? "hidden md:flex" : "flex")}>
          <Logo />
          <Navigation.Root className="hidden md:block" aria-label="주 메뉴">
            <Navigation.List className="relative flex items-center">
              <Navigation.Indicator activeIndex={activeIndex} className="ease-spring-soft top-1/2 h-9 -translate-y-1/2 rounded-full bg-bg-regular duration-500!" />
              {MENUS.map(({ category, label, href }, index) => (
                <Navigation.Item key={category} className="z-10">
                  <Navigation.Trigger
                    onClick={() => navigate(href, { viewTransition: true })}
                    aria-current={index === activeIndex ? "page" : undefined}
                    className={clsx(
                      "pressable h-9 cursor-pointer rounded-full px-4 text-[14px] transition-colors",
                      index === activeIndex ? "font-semibold text-text-main" : "font-medium text-text-info hover:text-text-main",
                    )}
                  >
                    {label}
                  </Navigation.Trigger>
                </Navigation.Item>
              ))}
            </Navigation.List>
          </Navigation.Root>
        </div>

        <User />
      </div>
    </header>
  );
};

export default Gnb;

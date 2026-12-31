import clsx from "clsx";
import { ChevronLeft } from "lucide-react";
import { ComponentPropsWithRef, forwardRef } from "react";
import { useNavigate } from "react-router";
import { Button } from "../base/Button";

/** 화면 본문의 틀. 좌우 마진(20px, 600px 이상 32px)과 최대 너비를 잡아요. */
const PageRoot = forwardRef<React.ComponentRef<"main">, ComponentPropsWithRef<"main">>((props, forwardedRef) => {
  const { className, ...rest } = props;
  return <main ref={forwardedRef} className={clsx("px-screen mx-auto w-full max-w-[1144px] pb-10", className)} {...rest} />;
});
PageRoot.displayName = "Page.Root";

interface PageHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** 타이틀 오른쪽에 놓는 요소 */
  action?: React.ReactNode;
  /**
   * 넣으면 타이틀 왼쪽에 뒤로가기 버튼을 그려요.
   * 모바일에서는 GNB가 뒤로가기와 타이틀을 보여주므로 헤더 전체를 숨겨요.
   */
  backTo?: string;
}
const PageHeader = ({ title, description, action, backTo }: PageHeaderProps) => {
  const navigate = useNavigate();
  return (
    <div className={clsx("animate-rise items-center gap-3 pt-4 md:pt-8", backTo ? "hidden md:flex" : "flex")}>
      {backTo && (
        <Button
          aria-label="뒤로가기"
          onClick={() => navigate(backTo, { viewTransition: true })}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bg-white text-icon-main hover:bg-bg-regular"
        >
          <ChevronLeft size={24} strokeWidth={1.5} />
        </Button>
      )}
      <div className="min-w-0 flex-1">
        <h1 className="text-headline-4 font-semibold break-keep text-text-main">{title}</h1>
        {description && <div className="text-body-2 mt-1 text-text-sub">{description}</div>}
      </div>
      {action}
    </div>
  );
};

/** PC에서 본문 8칸, 보조 4칸으로 나누는 2단 그리드. 모바일에서는 한 줄로 쌓여요. */
const PageGrid = forwardRef<React.ComponentRef<"div">, ComponentPropsWithRef<"div">>((props, forwardedRef) => {
  const { className, ...rest } = props;
  return <div ref={forwardedRef} className={clsx("md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-x-6", className)} {...rest} />;
});
PageGrid.displayName = "Page.Grid";

interface SectionProps extends Omit<ComponentPropsWithRef<"section">, "title"> {
  /** 코너 타이틀. 없으면 콘텐츠만 그려요. */
  title?: React.ReactNode;
  /** 타이틀 오른쪽에 놓는 요소. 전체보기 링크나 필터를 넣어요. */
  action?: React.ReactNode;
}
/**
 * 타이틀과 콘텐츠로 된 코너(Card UI 여백 활용 타입).
 * 첫 코너 위는 32px, 코너 사이는 40px이에요. 타이틀과 콘텐츠 사이는 12px이에요.
 */
const PageSection = forwardRef<React.ComponentRef<"section">, SectionProps>((props, forwardedRef) => {
  const { className, title, action, children, ...rest } = props;
  return (
    <section ref={forwardedRef} className={clsx("animate-rise mt-10 first:mt-8", className)} {...rest}>
      {(title || action) && (
        <div className="mb-3 flex min-h-9 items-center justify-between gap-3">
          <h2 className="text-title-4 min-w-0 font-semibold text-text-main">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
});
PageSection.displayName = "Page.Section";

export const Page = {
  Root: PageRoot,
  Header: PageHeader,
  Grid: PageGrid,
  Section: PageSection,
};

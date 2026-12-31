import { Button as BaseButton } from "@timeless-ui/react";
import clsx from "clsx";
import { ChevronRight } from "lucide-react";
import { forwardRef } from "react";

interface IconListItemProps extends Omit<React.ComponentProps<typeof BaseButton>, "title"> {
  /** 왼쪽 40px 아이콘 자리에 넣는 요소. `IconTile`을 넣어요. */
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** 화살표 왼쪽에 놓는 상세보기 자리. 짧은 문구나 뱃지를 넣어요. */
  extra?: React.ReactNode;
  /**
   * false면 오른쪽 화살표를 그리지 않아요.
   * @defaultValue true
   */
  arrow?: boolean;
}

/**
 * 아이콘, 타이틀과 본문, 화살표로 된 가로 리스트 행(아이콘 모듈 테이블 Medium을 응용한 64px). 행 전체가 버튼이에요.
 *
 * 좌우 여백이 8px라서 `p-2` 여백을 가진 카드 안에 넣어요. 그러면 내용은 카드 끝에서 16px, hover 면은 8px 떨어져요.
 */
const IconListItem = forwardRef<React.ComponentRef<typeof BaseButton>, IconListItemProps>((props, forwardedRef) => {
  const { icon, title, description, extra, arrow = true, className, ...rest } = props;
  return (
    <BaseButton
      ref={forwardedRef}
      className={clsx(
        "pressable group flex min-h-16 w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-3 text-left [--press-scale:0.98] hover:bg-bg-light",
        className,
      )}
      {...rest}
    >
      {icon}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] leading-[20px] font-semibold text-text-main">{title}</span>
        {description && (
          <span className={clsx("mt-0.5 block text-[13px] leading-[18px] text-text-info", typeof description === "string" && "truncate")}>{description}</span>
        )}
      </span>
      {(extra || arrow) && (
        <span className="flex shrink-0 items-center gap-0.5 text-[13px] leading-[18px] font-medium text-text-sub">
          {extra}
          {arrow && <ChevronRight size={16} className="ease-spring text-icon-info transition-transform duration-500 group-hover:translate-x-0.5" />}
        </span>
      )}
    </BaseButton>
  );
});

/** `IconListItem`의 `icon` 자리에 넣는 40px 아이콘 영역. 짧은 글자나 20px 아이콘을 담아요. 가이드의 Medium(36px, 모서리 14)과 Large(48px, 모서리 20) 사이 크기라 모서리도 그 사이인 16px로 맞췄어요. */
const IconTile = ({ className, ...props }: React.ComponentProps<"span">) => (
  <span
    className={clsx(
      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bg-regular text-[12px] font-semibold text-icon-main",
      className,
    )}
    {...props}
  />
);

export { IconListItem, IconTile };

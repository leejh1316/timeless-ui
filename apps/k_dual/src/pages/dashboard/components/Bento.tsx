import { Card } from "@src/components/base/Card";
import { stagger } from "@src/utils/stagger";
import clsx from "clsx";

interface BentoTileProps {
  title?: React.ReactNode;
  /** 타이틀 오른쪽에 놓는 요소 */
  action?: React.ReactNode;
  /** 차례로 등장하는 순번 */
  index?: number;
  /** 그리드에서 차지할 칸을 정해요. 예: "col-span-2 md:row-span-2" */
  className?: string;
  children: React.ReactNode;
}

/**
 * 홈 벤토 그리드의 한 칸. 그리드는 모바일 2열, PC 4열이에요.
 * 칸의 크기는 `className`의 `col-span-*`, `row-span-*`으로 정하고, 내용은 칸 높이를 채우도록 세로 flex로 쌓아요.
 */
export const BentoTile = ({ title, action, index = 0, className, children }: BentoTileProps) => (
  <Card.Root className={clsx("animate-rise flex min-w-0 flex-col rounded-2xl p-5", className)} style={stagger(index)}>
    {(title || action) && (
      <div className="mb-3 flex min-h-7 shrink-0 items-center justify-between gap-2">
        <h2 className="text-body-2 min-w-0 truncate font-semibold text-text-sub">{title}</h2>
        {action}
      </div>
    )}
    {children}
  </Card.Root>
);

export const BentoGrid = ({ children }: { children: React.ReactNode }) => (
  <div className="grid grid-cols-2 gap-3 pt-4 md:grid-cols-4 md:gap-4 md:pt-8">{children}</div>
);

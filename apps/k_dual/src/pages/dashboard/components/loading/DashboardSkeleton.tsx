import { Skeleton } from "@src/components/base/Skeleton";
import { Page } from "@src/components/layout/Page";
import { BentoGrid } from "../Bento";

// 벤토 그리드의 칸 크기와 순서를 그대로 따라요.
const TILES = [
  "col-span-2 h-[264px] md:row-span-2 md:h-auto",
  "h-[156px]",
  "h-[156px]",
  "col-span-2 h-[156px]",
  "col-span-2 h-[140px]",
  "h-[140px]",
  "h-[140px]",
  "col-span-2 h-[280px]",
  "col-span-2 h-[280px]",
];

const DashboardSkeleton = () => {
  return (
    <Page.Root>
      <BentoGrid>
        {TILES.map((className, i) => (
          <Skeleton key={i} className={`rounded-2xl ${className}`} />
        ))}
      </BentoGrid>
    </Page.Root>
  );
};

export default DashboardSkeleton;

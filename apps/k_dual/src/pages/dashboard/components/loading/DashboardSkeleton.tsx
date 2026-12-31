import { Card } from "@src/components/base/Card";
import { Skeleton } from "@src/components/base/Skeleton";
import { Page } from "@src/components/layout/Page";

const ListSkeleton = () => (
  <Card.Root className="p-2">
    {Array.from({ length: 3 }).map((_, i) => (
      <div key={i} className="flex h-16 items-center gap-3 px-2">
        <Skeleton className="h-10 w-10 rounded-xl" />
        <div className="min-w-0 flex-1">
          <Skeleton className="mb-1.5 h-5 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
    ))}
  </Card.Root>
);

const DashboardSkeleton = () => {
  return (
    <Page.Root>
      <div className="pt-4 md:pt-8">
        <Skeleton className="mb-2 h-8 w-32 md:h-11" />
        <Skeleton className="h-8 w-64 md:h-11" />
      </div>
      <Page.Grid>
        <div className="min-w-0">
          <Skeleton className="mt-6 h-[236px] w-full rounded-2xl md:mt-8 md:h-[208px]" />
          <Skeleton className="mt-10 mb-3 h-7 w-24" />
          <ListSkeleton />
          <Skeleton className="mt-10 mb-3 h-7 w-24" />
          <ListSkeleton />
        </div>
        <div className="hidden min-w-0 md:block">
          <Skeleton className="mt-8 mb-3 h-7 w-24" />
          <Skeleton className="h-[164px] w-full rounded-xl" />
        </div>
      </Page.Grid>
    </Page.Root>
  );
};

export default DashboardSkeleton;

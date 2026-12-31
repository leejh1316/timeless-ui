import { Card } from "@src/components/base/Card";
import { Skeleton } from "@src/components/base/Skeleton";

// 작성 폼은 로딩 중에도 그대로 보여주므로, 오른쪽 정보 영역만 스켈레톤으로 채워요.
const LearningDetailSkeleton = () => {
  return (
    <>
      {/* TrainingInfo Skeleton */}
      <Card.Root className="p-5 md:p-6">
        <Card.Header>
          <Skeleton className="h-6 w-24 rounded-md" />
        </Card.Header>
        <div className="grid grid-cols-2 gap-x-2 gap-y-3">
          <div className="col-span-2 space-y-1">
            <Skeleton className="h-3 w-12 rounded-sm" />
            <Skeleton className="h-5 w-full rounded-md" />
          </div>
          <div className="col-span-2 space-y-1">
            <Skeleton className="h-3 w-20 rounded-sm" />
            <Skeleton className="h-5 w-full rounded-md" />
          </div>
          <div className="col-span-2 space-y-1">
            <Skeleton className="h-3 w-24 rounded-sm" />
            <Skeleton className="h-5 w-full rounded-md" />
          </div>
          <div className="space-y-1">
            <Skeleton className="h-3 w-12 rounded-sm" />
            <Skeleton className="h-5 w-full rounded-md" />
          </div>
          <div className="space-y-1">
            <Skeleton className="h-3 w-8 rounded-sm" />
            <Skeleton className="h-5 w-full rounded-md" />
          </div>
        </div>
      </Card.Root>

      {/* TaskFeedback Skeleton */}
      <Card.Root className="p-5 md:p-6">
        <Card.Header>
          <Skeleton className="h-6 w-16 rounded-md" />
        </Card.Header>
        <div className="space-y-2">
          <Skeleton className="h-4 w-full rounded-sm" />
          <Skeleton className="h-4 w-3/4 rounded-sm" />
        </div>
      </Card.Root>

      {/* Feedback Skeleton */}
      <Card.Root className="p-5 md:p-6">
        <Card.Header>
          <Skeleton className="h-6 w-16 rounded-md" />
        </Card.Header>
        <div className="space-y-4">
          <div className="space-y-2">
            <Skeleton className="h-4 w-16 rounded-sm" />
            <Skeleton className="h-4 w-full rounded-sm" />
          </div>
          <div className="h-px bg-gray-100" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-16 rounded-sm" />
            <Skeleton className="h-4 w-full rounded-sm" />
          </div>
        </div>
      </Card.Root>
    </>
  );
};

export default LearningDetailSkeleton;

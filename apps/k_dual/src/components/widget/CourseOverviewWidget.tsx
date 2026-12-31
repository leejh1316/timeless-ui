import { useFetchLmsProgress } from "@src/api/endpoints/lms";
import { Card } from "@src/components/base/Card";
import CircularProgress from "@src/components/base/CircularProgress";
import { Skeleton } from "@src/components/base/Skeleton";
import { ProgressStatusEnum } from "@src/const/ProgressStatus";
import { useCountUp } from "@src/hooks/useCountUp";

interface CourseOverviewProps {
  /** -1이면 아직 과목을 모르는 상태라 조회하지 않아요. */
  lmsId: number | string;
}
/** 학습일지 작성 진행률 카드. 전체 주차 중 작성완료한 주차의 비율을 보여줘요. */
const CourseOverviewWidget = ({ lmsId }: CourseOverviewProps) => {
  const { data, isLoading } = useFetchLmsProgress({ lmsId }, lmsId !== -1);

  const totalCount = data?.weeks.length ?? 0;
  const completedCount = data?.progress.filter((progress) => progress.status === ProgressStatusEnum.COMPLETED).length ?? 0;
  const percent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const shownPercent = useCountUp(percent);

  return (
    <Card.Root className="w-full p-5">
      {isLoading ? (
        <div className="flex items-center justify-between">
          <div>
            <Skeleton className="mb-2 h-4 w-20" />
            <Skeleton className="h-10 w-24" />
          </div>
          <Skeleton className="h-16 w-16 rounded-full" />
        </div>
      ) : (
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-body-3 text-text-info">전체 진행률</div>
            <div className="text-[28px] leading-[1.4] font-semibold text-text-main tabular-nums">
              {shownPercent}
              <span className="ml-0.5 text-[18px] text-text-sub">%</span>
            </div>
          </div>
          <CircularProgress percent={percent} />
        </div>
      )}
      <div className="mt-4 flex items-center justify-between rounded-lg bg-bg-light px-4 py-3">
        <span className="text-body-3 text-text-sub">작성 완료</span>
        {isLoading ? (
          <Skeleton className="h-5 w-16" />
        ) : (
          <span className="text-body-2 font-semibold text-text-main tabular-nums">
            {completedCount}
            <span className="font-regular text-text-sub"> / {totalCount}주</span>
          </span>
        )}
      </div>
    </Card.Root>
  );
};

export default CourseOverviewWidget;

import { LmsMain } from "@src/api/schema/lms/lms-main";
import { ProgressStatus } from "@src/api/schema/lms/lms-progress";
import { Card } from "@src/components/base/Card";
import { Skeleton } from "@src/components/base/Skeleton";
import CourseSwitcher from "@src/components/widget/CourseSwitcher";
import WeekMap, { WeekMapLegend } from "@src/components/widget/WeekMap";
import { ProgressStatusEnum } from "@src/const/ProgressStatus";
import { StatusEnum } from "@src/const/Status";
import { useCountUp } from "@src/hooks/useCountUp";

interface CourseInfoProps {
  lmsId?: number | string;
  lmsData?: LmsMain;
  progressStatus?: ProgressStatus[];
  isLoading?: boolean;
}

/**
 * 학습일지 화면 맨 위의 과목 요약 카드. 과목 이름(누르면 과목 선택), 과목 정보, 진도와 작성 비율, 주차 지도를 한 장에 모아요.
 */
const CourseInfo = ({ lmsId, lmsData, progressStatus, isLoading }: CourseInfoProps) => {
  const { courseInfo, progressInfo, weeklySchedule = [] } = lmsData ?? {};
  const totalWeekCount = weeklySchedule.length;
  const passedWeekCount = weeklySchedule.filter((week) => week.status === StatusEnum.COMPLETED).length;
  const writtenWeekCount = progressStatus?.filter((item) => item.status === ProgressStatusEnum.COMPLETED).length ?? 0;

  const facts = [
    courseInfo?.semester,
    courseInfo?.professorName && `${courseInfo.professorName} 교수`,
    courseInfo?.departmentName,
    courseInfo?.credits,
    courseInfo?.studentCount,
    progressInfo && `훈련 ${progressInfo.totalHours}시간`,
  ].filter(Boolean);

  return (
    <Card.Root className="animate-rise mt-4 rounded-2xl md:mt-8">
      <div className="p-5 md:grid md:grid-cols-[minmax(0,1fr)_260px] md:gap-8 md:p-6">
        <div className="min-w-0">
          <p className="text-caption-1 font-semibold text-text-brand">학습일지</p>
          <div className="mt-1">
            <CourseSwitcher compact courseName={isLoading ? undefined : lmsData?.courseName} activeId={lmsId} />
          </div>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {isLoading
              ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-7 w-20 rounded-full" />)
              : facts.map((fact) => (
                  <li key={fact} className="text-caption-1 flex h-7 items-center rounded-full bg-bg-regular px-3 text-text-sub">
                    {fact}
                  </li>
                ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-col justify-center gap-4 md:mt-0">
          <RatioBar label="진도" count={passedWeekCount} total={totalWeekCount} unit="주차" isLoading={isLoading} barClassName="bg-bg-black" />
          <RatioBar label="작성" count={writtenWeekCount} total={totalWeekCount} unit="주" isLoading={isLoading} barClassName="bg-brand-main" />
        </div>
      </div>

      <div className="border-t border-line-light px-5 py-4 md:px-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-body-3 font-semibold text-text-sub">주차별 작성 지도</h2>
          <WeekMapLegend />
        </div>
        {isLoading || !lmsData || !progressStatus || lmsId === undefined ? (
          <div className="flex flex-wrap gap-1.5">
            {Array.from({ length: 15 }).map((_, i) => (
              <Skeleton key={i} className="h-8 w-8" />
            ))}
          </div>
        ) : (
          <WeekMap lmsId={lmsId} weekSchedules={weeklySchedule} progressStatus={progressStatus} />
        )}
      </div>
    </Card.Root>
  );
};

interface RatioBarProps {
  label: string;
  count: number;
  total: number;
  unit: string;
  barClassName: string;
  isLoading?: boolean;
}
const RatioBar = ({ label, count, total, unit, barClassName, isLoading }: RatioBarProps) => {
  const percent = total ? Math.round((count / total) * 100) : 0;
  const shownPercent = useCountUp(percent);
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-body-3 font-medium text-text-sub">{label}</span>
        {isLoading ? (
          <Skeleton className="h-5 w-24" />
        ) : (
          <span className="text-body-3 text-text-info tabular-nums">
            {count} / {total}
            {unit}
            <span className="ml-2 text-[15px] font-semibold text-text-main">{shownPercent}%</span>
          </span>
        )}
      </div>
      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-bg-regular">
        {!isLoading && <div className={`animate-grow-x h-full rounded-full ${barClassName}`} style={{ width: `${percent}%` }} />}
      </div>
    </div>
  );
};

export default CourseInfo;

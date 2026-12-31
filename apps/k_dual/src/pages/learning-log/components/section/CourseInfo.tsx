import { LmsMain } from "@src/api/schema/lms/lms-main";
import { Card } from "@src/components/base/Card";
import { Skeleton } from "@src/components/base/Skeleton";
import { Page } from "@src/components/layout/Page";
import { useCountUp } from "@src/hooks/useCountUp";

interface CourseInfoProps {
  lmsData?: LmsMain;
  isLoading?: boolean;
}
const CourseInfo = ({ lmsData, isLoading }: CourseInfoProps) => {
  const { courseInfo, progressInfo, weeklySchedule } = lmsData ?? {};
  const completedWeekCount = weeklySchedule?.filter((week) => week.status === "completed").length ?? 0;
  const totalWeekCount = weeklySchedule?.length ?? 0;
  const progressPercentage = totalWeekCount ? Math.round((completedWeekCount / totalWeekCount) * 100) : 0;
  const shownPercentage = useCountUp(progressPercentage);

  const rows = [
    { label: "년도/학기", value: courseInfo?.semester },
    { label: "지도교수", value: courseInfo?.professorName },
    { label: "학부", value: courseInfo?.departmentName },
    { label: "학점", value: courseInfo?.credits },
    { label: "수강인원", value: courseInfo?.studentCount.replace("수강", "") },
    { label: "훈련시간", value: progressInfo ? `${progressInfo.totalHours}시간` : undefined },
  ];

  return (
    <Page.Section title="과목 정보" className="mt-6! md:mt-8!">
      <Card.Root className="p-5">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-body-3 text-text-info">진도율</div>
            {isLoading ? (
              <Skeleton className="mt-1 h-9 w-20" />
            ) : (
              <div className="text-[28px] leading-[1.4] font-semibold text-text-main tabular-nums">
                {shownPercentage}
                <span className="ml-0.5 text-[18px] text-text-sub">%</span>
              </div>
            )}
          </div>
          <div className="text-body-3 pb-1.5 text-text-sub tabular-nums">
            {isLoading ? <Skeleton className="h-4 w-16" /> : `${completedWeekCount} / ${totalWeekCount}주차`}
          </div>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-bg-regular">
          {!isLoading && (
            <div
              className="animate-grow-x h-full rounded-full bg-linear-to-r from-brand-sub-1 to-brand-main"
              style={{ width: `${progressPercentage}%` }}
            />
          )}
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 border-t border-line-light pt-5">
          {rows.map((row) => (
            <div key={row.label} className="min-w-0">
              <dt className="text-caption-2 text-text-info">{row.label}</dt>
              <dd className="text-body-2 mt-0.5 font-medium break-all text-text-main">
                {isLoading ? <Skeleton className="h-5 w-16" /> : (row.value ?? "-")}
              </dd>
            </div>
          ))}
        </dl>
      </Card.Root>
    </Page.Section>
  );
};

export default CourseInfo;

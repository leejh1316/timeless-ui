import { WeeklySchedule } from "@src/api/schema/lms/lms-main";
import { ProgressStatus } from "@src/api/schema/lms/lms-progress";
import { Button } from "@src/components/base/Button";
import { ProgressStatusEnum, ProgressStatusLabel } from "@src/const/ProgressStatus";
import { StatusEnum } from "@src/const/Status";
import { stagger } from "@src/utils/stagger";
import clsx from "clsx";
import { useNavigate } from "react-router";

interface WeekMapProps {
  lmsId: number | string;
  weekSchedules: WeeklySchedule[];
  /** `weekSchedules`와 같은 순서의 작성 상태 */
  progressStatus: ProgressStatus[];
  className?: string;
}

/**
 * 모든 주차를 번호 칸으로 늘어놓은 지도. 칸의 색으로 작성 상태를 보여주고, 누르면 그 주차의 학습활동서를 열어요.
 *
 * 작성완료는 브랜드 면, 부분작성은 옅은 브랜드 면, 미작성은 붉은 면이에요.
 * 아직 시작하지 않은 주차는 회색이고, 지금 주차에는 검은 테두리를 둘러요.
 */
const WeekMap = ({ lmsId, weekSchedules, progressStatus, className }: WeekMapProps) => {
  const navigate = useNavigate();
  return (
    <ul className={clsx("flex flex-wrap gap-1.5", className)}>
      {weekSchedules.map((schedule, index) => {
        const status = progressStatus[index]?.status ?? ProgressStatusEnum.NOT_STARTED;
        const isUpcoming = schedule.status === StatusEnum.NOT_STARTED;
        const isCurrent = schedule.status === StatusEnum.IN_PROGRESS;
        return (
          <li key={schedule.week} className="animate-pop" style={stagger(Math.min(index, 16))}>
            <Button
              aria-label={`${schedule.week}주차 ${schedule.title}, ${isUpcoming ? "미진행" : ProgressStatusLabel[status]}`}
              aria-current={isCurrent ? "true" : undefined}
              title={schedule.title}
              onClick={() => navigate(`/learning-log/${lmsId}/detail/${schedule.week}`, { viewTransition: true })}
              className={clsx(
                "flex h-8 w-8 items-center justify-center rounded-md text-[12px] font-semibold tabular-nums [--press-scale:0.9]",
                isCurrent && "ring-2 ring-line-black ring-offset-2",
                isUpcoming
                  ? "bg-bg-regular text-text-disabled"
                  : {
                      "bg-brand-main text-text-white": status === ProgressStatusEnum.COMPLETED,
                      "bg-brand-subtle text-text-brand": status === ProgressStatusEnum.IN_PROGRESS,
                      "bg-red-50 text-red-700": status === ProgressStatusEnum.NOT_STARTED,
                    },
              )}
            >
              {schedule.week}
            </Button>
          </li>
        );
      })}
    </ul>
  );
};

/** `WeekMap` 칸 색의 뜻을 알려주는 범례 */
export const WeekMapLegend = ({ className }: { className?: string }) => {
  const items = [
    { label: ProgressStatusLabel[ProgressStatusEnum.COMPLETED], className: "bg-brand-main" },
    { label: ProgressStatusLabel[ProgressStatusEnum.IN_PROGRESS], className: "bg-brand-subtle" },
    { label: ProgressStatusLabel[ProgressStatusEnum.NOT_STARTED], className: "bg-red-50" },
    { label: "미진행", className: "bg-bg-regular" },
  ];
  return (
    <ul className={clsx("text-caption-2 flex flex-wrap gap-x-3 gap-y-1 text-text-info", className)}>
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-1">
          <span aria-hidden className={clsx("h-2.5 w-2.5 rounded-xs", item.className)} />
          {item.label}
        </li>
      ))}
    </ul>
  );
};

export default WeekMap;

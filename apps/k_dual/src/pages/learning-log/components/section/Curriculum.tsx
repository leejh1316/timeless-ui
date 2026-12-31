import { WeeklySchedule } from "@src/api/schema/lms/lms-main";
import { ProgressStatus } from "@src/api/schema/lms/lms-progress";
import { Button } from "@src/components/base/Button";
import { Label, LabelColor } from "@src/components/base/Label";
import { Skeleton } from "@src/components/base/Skeleton";
import { ProgressStatusEnum, ProgressStatusLabel } from "@src/const/ProgressStatus";
import { StatusEnum, StatusLabel } from "@src/const/Status";
import { stagger } from "@src/utils/stagger";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";

export type WeekFilterKey = "all" | ProgressStatusEnum;

const FILTERS: { key: WeekFilterKey; label: string }[] = [
  { key: "all", label: "전체" },
  { key: ProgressStatusEnum.NOT_STARTED, label: ProgressStatusLabel[ProgressStatusEnum.NOT_STARTED] },
  { key: ProgressStatusEnum.IN_PROGRESS, label: ProgressStatusLabel[ProgressStatusEnum.IN_PROGRESS] },
  { key: ProgressStatusEnum.COMPLETED, label: ProgressStatusLabel[ProgressStatusEnum.COMPLETED] },
];

/** 주차와 작성 상태를 한 쌍으로 묶어요. 두 목록은 같은 순서로 내려와요. */
const pairWeeks = (weekSchedules: WeeklySchedule[] = [], progressStatus: ProgressStatus[] = []) =>
  weekSchedules.map((schedule, index) => ({ schedule, progress: progressStatus[index] }));

const matches = (filter: WeekFilterKey, progress?: ProgressStatus) => filter === "all" || progress?.status === filter;

interface WeekFilterProps {
  value: WeekFilterKey;
  onChange: (value: WeekFilterKey) => void;
  weekSchedules?: WeeklySchedule[];
  progressStatus?: ProgressStatus[];
}

/**
 * 작성 상태로 주차를 거르는 메뉴. PC에서는 왼쪽 단에 세로로 쌓고, 모바일에서는 가로로 넘기는 칩 줄이 돼요.
 */
export const WeekFilter = ({ value, onChange, weekSchedules, progressStatus }: WeekFilterProps) => {
  const weeks = pairWeeks(weekSchedules, progressStatus);
  return (
    <div
      role="group"
      aria-label="작성 상태로 거르기"
      className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] tab:-mx-8 tab:px-8 md:mx-0 md:flex-col md:gap-1 md:overflow-visible md:px-0"
    >
      {FILTERS.map((filter) => {
        const isActive = filter.key === value;
        return (
          <Button
            key={filter.key}
            aria-pressed={isActive}
            onClick={() => onChange(filter.key)}
            className={clsx(
              "flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[13px] md:h-11 md:justify-between md:rounded-lg md:px-3 md:text-[14px]",
              isActive ? "bg-bg-black font-semibold text-text-white" : "bg-bg-white font-medium text-text-sub hover:bg-bg-regular md:bg-transparent",
            )}
          >
            {filter.label}
            <span className={clsx("tabular-nums", isActive ? "text-alpha-white-70" : "text-text-info")}>
              {weeks.filter((week) => matches(filter.key, week.progress)).length}
            </span>
          </Button>
        );
      })}
    </div>
  );
};

interface WeekGridProps {
  lmsId?: number | string;
  filter: WeekFilterKey;
  weekSchedules?: WeeklySchedule[];
  progressStatus?: ProgressStatus[];
  isLoading?: boolean;
}

/** 주차를 카드로 늘어놓은 그리드. 480px 이상에서 2열이에요. 카드를 누르면 그 주차의 학습활동서를 열어요. */
export const WeekGrid = ({ lmsId, filter, weekSchedules, progressStatus, isLoading }: WeekGridProps) => {
  if (isLoading) {
    return (
      <div className="grid gap-3 min-[480px]:grid-cols-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-[132px] rounded-xl" />
        ))}
      </div>
    );
  }

  const weeks = pairWeeks(weekSchedules, progressStatus).filter((week) => matches(filter, week.progress));
  if (weeks.length === 0) {
    return <p className="text-body-2 animate-fade-in rounded-xl bg-bg-regular px-5 py-16 text-center text-text-sub">여기에 해당하는 주차가 아직 없어요.</p>;
  }

  return (
    // 필터를 바꾸면 카드가 처음부터 다시 등장하도록 key를 줘요.
    <ul key={filter} className="grid gap-3 min-[480px]:grid-cols-2">
      {weeks.map(({ schedule, progress }, index) => (
        // 처음 몇 개만 차례로 등장시켜요. 뒤쪽 주차까지 지연하면 스크롤했을 때 늦게 나타나요.
        <li key={schedule.week} className="animate-rise" style={stagger(Math.min(index, 8))}>
          <WeekCard lmsId={lmsId ?? progress?.courseId} schedule={schedule} progress={progress} />
        </li>
      ))}
    </ul>
  );
};

const progressColor: Record<ProgressStatusEnum, LabelColor> = {
  [ProgressStatusEnum.NOT_STARTED]: "danger",
  [ProgressStatusEnum.IN_PROGRESS]: "warning",
  [ProgressStatusEnum.COMPLETED]: "primary",
};

interface WeekCardProps {
  lmsId?: number | string;
  schedule: WeeklySchedule;
  progress?: ProgressStatus;
}
const WeekCard = ({ lmsId, schedule, progress }: WeekCardProps) => {
  const navigate = useNavigate();
  const isCurrentWeek = schedule.status === StatusEnum.IN_PROGRESS;
  const isNotStarted = schedule.status === StatusEnum.NOT_STARTED;
  const isWritten = progress?.status === ProgressStatusEnum.COMPLETED;

  return (
    <Button
      aria-current={isCurrentWeek ? "true" : undefined}
      onClick={() => navigate(`/learning-log/${lmsId}/detail/${schedule.week}`, { viewTransition: true })}
      className={clsx(
        "shadow-icon-card group flex h-full min-h-[132px] w-full flex-col rounded-xl bg-bg-white p-4 text-left [--press-scale:0.98] hover:bg-bg-light",
        // 지금 주차만 브랜드 테두리로 구분해요.
        isCurrentWeek && "ring-2 ring-brand-main",
      )}
    >
      <span className="flex w-full items-center justify-between gap-2">
        <span className={clsx("text-[13px] font-semibold tabular-nums", isCurrentWeek ? "text-text-brand" : "text-text-info")}>
          {schedule.week}주차{isCurrentWeek && ` · ${StatusLabel[StatusEnum.IN_PROGRESS]}`}
        </span>
        <span className="flex shrink-0 gap-1">
          {schedule.isEvaluation && <Label color="secondary">수행평가</Label>}
          {/* 아직 시작하지 않은 주차는 작성 상태 대신 미진행을 보여줘요. */}
          {isNotStarted ? (
            <Label color="default">{StatusLabel[StatusEnum.NOT_STARTED]}</Label>
          ) : (
            progress && <Label color={progressColor[progress.status]}>{ProgressStatusLabel[progress.status]}</Label>
          )}
        </span>
      </span>

      <span className="mt-2 line-clamp-2 text-[15px] leading-[1.4] font-semibold break-keep text-text-main">{schedule.title}</span>

      <span className="mt-auto flex w-full items-end justify-between gap-2 pt-3">
        <span className="text-caption-2 text-text-info tabular-nums">{schedule.period.replace(/-/g, ".")}</span>
        <span className="flex shrink-0 items-center gap-0.5 text-[13px] font-medium text-text-sub group-hover:text-text-main">
          {isWritten ? "보기" : "쓰기"}
          <ArrowRight size={14} className="ease-spring transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </span>
    </Button>
  );
};

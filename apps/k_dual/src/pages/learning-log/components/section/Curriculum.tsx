import { WeeklySchedule } from "@src/api/schema/lms/lms-main";
import { ProgressStatus } from "@src/api/schema/lms/lms-progress";
import { Card } from "@src/components/base/Card";
import { Label, LabelColor } from "@src/components/base/Label";
import { IconListItem, IconTile } from "@src/components/base/ListItem";
import { Skeleton } from "@src/components/base/Skeleton";
import { Page } from "@src/components/layout/Page";
import { ProgressStatusEnum, ProgressStatusLabel } from "@src/const/ProgressStatus";
import { StatusEnum, StatusLabel } from "@src/const/Status";
import { stagger } from "@src/utils/stagger";
import { Tabs } from "@timeless-ui/react";
import clsx from "clsx";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";

interface CurriculumProps {
  weekSchedules?: WeeklySchedule[];
  progressStatus?: ProgressStatus[];
  isLoading?: boolean;
}

const Curriculum = ({ weekSchedules, progressStatus, isLoading }: CurriculumProps) => {
  const tabs = useMemo(() => {
    const tabs: Record<string, { label: string; items: WeeklySchedule[] }> = {
      all: { label: "전체", items: [] },
      [ProgressStatusEnum.IN_PROGRESS]: { label: ProgressStatusLabel[ProgressStatusEnum.IN_PROGRESS], items: [] },
      [ProgressStatusEnum.NOT_STARTED]: { label: ProgressStatusLabel[ProgressStatusEnum.NOT_STARTED], items: [] },
      [ProgressStatusEnum.COMPLETED]: { label: ProgressStatusLabel[ProgressStatusEnum.COMPLETED], items: [] },
    };

    if (!weekSchedules || !progressStatus) return tabs;

    tabs["all"].items = weekSchedules;
    progressStatus.forEach((status, index) => {
      tabs[status.status].items.push(weekSchedules[index]);
    });

    return tabs;
  }, [weekSchedules, progressStatus]);

  const [activeTab, setActiveTab] = useState("all");
  const listRef = useRef<HTMLDivElement>(null);
  const [clip, setClip] = useState<{ left: number; right: number }>();
  // 탭 개수 숫자가 바뀌면 칩 너비도 바뀌어서, 숫자가 바뀔 때와 줄 너비가 바뀔 때 다시 재요.
  const counts = Object.values(tabs)
    .map((tab) => tab.items.length)
    .join();
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const active = list.querySelector<HTMLElement>('[role="tab"][data-active="true"]');
      if (!active) return;
      // offsetWidth는 정수로 반올림돼서 끝이 1px 잘릴 수 있어요. 소수점까지 나오는 값으로 재요.
      const listRect = list.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      setClip({ left: activeRect.left - listRect.left, right: listRect.right - activeRect.right });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [activeTab, counts]);

  return (
    <Page.Section title="주차별 학습일정" className="mt-10! md:mt-8!">
      <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
        {/* 가로 스크롤은 바깥에서 해요. 검은 면의 위치를 Tabs.List 기준으로 재서, 스크롤해도 어긋나지 않아요. */}
        <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] tab:-mx-8 tab:px-8 md:-mx-3 md:px-3">
          <Tabs.List ref={listRef} className="relative inline-flex gap-2">
            {Object.entries(tabs).map(([key, tab]) => (
              <Tabs.Trigger key={key} value={key} className={clsx(chipClassName, "pressable cursor-pointer bg-bg-white text-text-main")}>
                <ChipLabel label={tab.label} count={tab.items.length} />
              </Tabs.Trigger>
            ))}
            {/*
              선택 표시는 탭 줄을 검은 면과 흰 글자로 똑같이 한 번 더 그린 층이에요. 선택한 탭 자리만 clip-path로 잘라 보여주고, 자르는 위치를 옮겨서 검은 면이 흰 칩 위를 지나가게 해요.
              글자를 mix-blend로 반전하면 흰 칩 위의 글자가 더 굵게 그려져서 같은 글자를 두 색으로 따로 그려요.
            */}
            <div
              aria-hidden
              className="ease-spring-soft pointer-events-none absolute inset-y-0 -inset-x-3 flex gap-2 bg-bg-black px-3 text-text-white transition-[clip-path] duration-500"
              // 층을 탭 줄보다 좌우로 12px 넓게 깔아요. 첫 탭과 마지막 탭에서 검은 면이 층의 끝과 겹치면, 스프링이 넘칠 때 끝이 잘려 보여요.
              style={{ clipPath: clip ? `inset(0 ${clip.right + EDGE}px 0 ${clip.left + EDGE}px round 999px)` : "inset(0 100% 0 0)" }}
            >
              {Object.entries(tabs).map(([key, tab]) => (
                <span key={key} className={chipClassName}>
                  <ChipLabel label={tab.label} count={tab.items.length} />
                </span>
              ))}
            </div>
          </Tabs.List>
        </div>

        <Card.Root className="mt-3 p-2">
          {Object.entries(tabs).map(([key, tab]) => (
            <Tabs.Content key={key} value={key}>
              <CurriculumList isLoading={isLoading!} weekSchedules={tab.items} progressStatus={progressStatus!} />
            </Tabs.Content>
          ))}
        </Card.Root>
      </Tabs.Root>
    </Page.Section>
  );
};

/** 선택 표시 층이 탭 줄 밖으로 나가는 좌우 폭(px). `-inset-x-3`, `px-3`과 같은 값이에요. */
const EDGE = 12;
const chipClassName = "flex h-9 shrink-0 items-center rounded-full px-3 text-[13px] font-regular whitespace-nowrap";
const ChipLabel = ({ label, count }: { label: string; count: number }) => (
  <>
    {label}&nbsp;<span className="tabular-nums opacity-70">{count}</span>
  </>
);

interface CurriculumListProps {
  isLoading: boolean;
  weekSchedules: WeeklySchedule[];
  progressStatus: ProgressStatus[];
}
const CurriculumListSkeletons = () => (
  <div>
    {[...Array(5)].map((_, i) => (
      <div key={i} className="flex h-16 items-center gap-3 px-2">
        <Skeleton className="h-10 w-10 shrink-0 rounded-xl" />
        <div className="min-w-0 flex-1">
          <Skeleton className="mb-1.5 h-5 w-1/2" />
          <Skeleton className="h-4 w-1/3" />
        </div>
      </div>
    ))}
  </div>
);
const CurriculumList = ({ isLoading, weekSchedules, progressStatus }: CurriculumListProps) => {
  if (isLoading) {
    return <CurriculumListSkeletons />;
  }
  if (weekSchedules.length === 0) {
    return <p className="text-body-2 animate-fade-in px-5 py-16 text-center text-text-sub">여기에 해당하는 주차가 아직 없어요.</p>;
  }

  return (
    <ul>
      {weekSchedules.map((weekSchedule, index) => (
        // 처음 몇 개만 차례로 등장시켜요. 뒤쪽 주차까지 지연하면 스크롤했을 때 늦게 나타나요.
        <li key={weekSchedule.week} className="animate-rise" style={stagger(Math.min(index, 8))}>
          <CurriculumItem weekSchedule={weekSchedule} progressStatus={progressStatus[Number(weekSchedule.week) - 1]} />
        </li>
      ))}
    </ul>
  );
};

interface CurriculumItemProps {
  weekSchedule: WeeklySchedule;
  progressStatus: ProgressStatus;
}
const progressColor: Record<ProgressStatusEnum, LabelColor> = {
  [ProgressStatusEnum.NOT_STARTED]: "danger",
  [ProgressStatusEnum.IN_PROGRESS]: "warning",
  [ProgressStatusEnum.COMPLETED]: "primary",
};
const CurriculumItem = ({ weekSchedule, progressStatus }: CurriculumItemProps) => {
  const params = useParams<{ id: string }>();
  const navigate = useNavigate();

  const isCurrentWeek = weekSchedule.status === StatusEnum.IN_PROGRESS;
  const isNotStarted = weekSchedule.status === StatusEnum.NOT_STARTED;

  return (
    <IconListItem
      onClick={() => navigate(`/learning-log/${params?.id ?? progressStatus.courseId}/detail/${weekSchedule.week}`, { viewTransition: true })}
      icon={
        <IconTile
          className={clsx({
                        "bg-purple-50! text-purple-900!": !isCurrentWeek && weekSchedule.isEvaluation,
            "bg-brand-main! text-text-white!": isCurrentWeek,
          })}
        >
          {weekSchedule.week}주
        </IconTile>
      }
      title={weekSchedule.title}
      description={
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>{weekSchedule.period.replace(/-/g, ".")}</span>
          <span className="flex gap-1">
            {isCurrentWeek && <Label color="info">{StatusLabel[StatusEnum.IN_PROGRESS]}</Label>}
            {isNotStarted && <Label color="default">{StatusLabel[StatusEnum.NOT_STARTED]}</Label>}
            {/* 아직 시작하지 않은 주차는 작성 상태를 보여주지 않아요. */}
            {!isNotStarted && <Label color={progressColor[progressStatus.status]}>{ProgressStatusLabel[progressStatus.status]}</Label>}
            {weekSchedule.isEvaluation && <Label color="secondary">수행평가</Label>}
          </span>
        </span>
      }
    />
  );
};

export default Curriculum;

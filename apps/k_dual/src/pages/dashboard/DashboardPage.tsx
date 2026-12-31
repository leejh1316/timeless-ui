import { useFetchHome } from "@src/api/endpoints/home";
import { useFetchLmsMain, useFetchLmsProgress } from "@src/api/endpoints/lms";
import { useFetchMyCourseList, useFetchMyInfo } from "@src/api/endpoints/my";
import { Button } from "@src/components/base/Button";
import CircularProgress from "@src/components/base/CircularProgress";
import { CourseList, SemesterSelect, useMyCourse } from "@src/components/widget/MyCourseWidget";
import { NoticeList, ViewAllLink } from "@src/components/widget/NoticeWidget";
import WeekMap, { WeekMapLegend } from "@src/components/widget/WeekMap";
import { Page } from "@src/components/layout/Page";
import { ProgressStatusEnum, ProgressStatusLabel } from "@src/const/ProgressStatus";
import { useCountUp } from "@src/hooks/useCountUp";
import { stagger } from "@src/utils/stagger";
import { ArrowUpRight, FolderUp, LucideIcon, Megaphone } from "lucide-react";
import { useNavigate } from "react-router";
import { BentoGrid, BentoTile } from "./components/Bento";
import DashboardSkeleton from "./components/loading/DashboardSkeleton";
import CurrentWeekReport from "./components/section/CurrentWeekReport";

const DashboardPage = () => {
  const { data: myInfoData, isSuccess: isMyInfoLoaded, isLoading: isMyInfoLoading } = useFetchMyInfo();
  const { isSuccess: isHomeLoaded, data: homeData, isLoading: isHomeLoading } = useFetchHome();
  const { data: courseData, isSuccess: isCourseLoaded, isLoading: isCourseLoading } = useFetchMyCourseList();
  const firstLmsId = courseData?.courseList[0]?.lmsId;
  const hasCourse = firstLmsId !== undefined;
  const { data: mainData, isSuccess: isMainLoaded, isLoading: isMainLoading } = useFetchLmsMain({ id: firstLmsId! }, hasCourse);
  const {
    data: progressData,
    isSuccess: isProgressLoaded,
    isLoading: isProgressLoading,
  } = useFetchLmsProgress({ lmsId: firstLmsId! }, hasCourse);
  const courseState = useMyCourse(courseData);

  const isLoading = isMyInfoLoading || isHomeLoading || isCourseLoading || isMainLoading || isProgressLoading;
  const isLoaded = isMyInfoLoaded && isHomeLoaded && isCourseLoaded && isMainLoaded && isProgressLoaded;

  const progress = progressData?.progress ?? [];
  const totalCount = progress.length;
  const countOf = (status: ProgressStatusEnum) => progress.filter((item) => item.status === status).length;
  const completedCount = countOf(ProgressStatusEnum.COMPLETED);
  const percent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <>
      <title>홈 - K-dual</title>
      {isLoading && <DashboardSkeleton />}
      {isLoaded && mainData && (
        <Page.Root>
          {/*
            PC 4열 배치예요.
            [ 이번 주 2x2 ][ 진행률 ][ 훈련시간 ]
            [             ][ 주차 지도 2x1     ]
            [ 작성 현황 2x1 ][ 최종결과물 ][ 교과 공지 ]
            [ 수강 과목 2x1 ][ 공지사항 2x1        ]
            모바일은 2열이라 2칸짜리는 한 줄을 다 쓰고, 1칸짜리는 둘씩 나란히 놓여요.
          */}
          <BentoGrid>
            <CurrentWeekReport
              className="col-span-2 md:row-span-2"
              userName={myInfoData?.name ?? ""}
              schedule={mainData.weeklySchedule[Math.max(mainData.progressInfo.currentWeek - 1, 0)]}
              courseId={firstLmsId}
              courseName={mainData.courseName}
            />

            <BentoTile title="작성 진행률" index={1}>
              <ProgressTile percent={percent} completedCount={completedCount} totalCount={totalCount} />
            </BentoTile>

            <BentoTile title="훈련시간" index={2}>
              <HoursTile completedHours={mainData.progressInfo.completedHours} totalHours={mainData.progressInfo.totalHours} />
            </BentoTile>

            <BentoTile
              title="주차별 작성 지도"
              index={3}
              className="col-span-2"
              action={<WeekMapLegend className="tab:flex hidden justify-end" />}
            >
              <WeekMap lmsId={firstLmsId!} weekSchedules={mainData.weeklySchedule} progressStatus={progress} className="my-auto" />
              <WeekMapLegend className="tab:hidden mt-3" />
            </BentoTile>

            <BentoTile title="작성 현황" index={4} className="col-span-2">
              <StatusTile
                counts={[
                  { status: ProgressStatusEnum.COMPLETED, count: completedCount, barClassName: "bg-brand-main" },
                  {
                    status: ProgressStatusEnum.IN_PROGRESS,
                    count: countOf(ProgressStatusEnum.IN_PROGRESS),
                    barClassName: "bg-brand-sub-1",
                  },
                  {
                    status: ProgressStatusEnum.NOT_STARTED,
                    count: countOf(ProgressStatusEnum.NOT_STARTED),
                    barClassName: "bg-icon-xsmall",
                  },
                ]}
              />
            </BentoTile>

            <ShortcutTile
              index={5}
              Icon={FolderUp}
              title="최종결과물"
              description="결과물과 보고서 제출"
              to={`/learning-log/${firstLmsId}/final-result`}
            />
            <ShortcutTile
              index={6}
              Icon={Megaphone}
              title="교과 공지"
              description={`최근 글 ${mainData.noticeList.length}건`}
              to={`/community/course/${firstLmsId}`}
            />

            <BentoTile title="수강 과목" index={7} className="col-span-2" action={<SemesterSelect state={courseState} />}>
              <div className="-mx-4 -mb-4">
                <CourseList state={courseState} />
              </div>
            </BentoTile>

            <BentoTile title="공지사항" index={8} className="col-span-2" action={<ViewAllLink to="/community" />}>
              <div className="-mx-3 -mb-2">
                <NoticeList noticeList={homeData?.noticeList ?? []} viewAllLink="/community" />
              </div>
            </BentoTile>
          </BentoGrid>
        </Page.Root>
      )}
    </>
  );
};

const ProgressTile = ({ percent, completedCount, totalCount }: { percent: number; completedCount: number; totalCount: number }) => {
  const shownPercent = useCountUp(percent);
  return (
    <div className="my-auto flex flex-col items-center gap-2">
      <CircularProgress percent={percent} size={84} strokeWidth={9}>
        <span className="text-text-main text-[18px] font-semibold tabular-nums">
          {shownPercent}
          <span className="text-text-sub text-[12px]">%</span>
        </span>
      </CircularProgress>
      <p className="text-caption-1 text-text-info tabular-nums">
        {completedCount} / {totalCount}주 작성완료
      </p>
    </div>
  );
};

const HoursTile = ({ completedHours, totalHours }: { completedHours: number; totalHours: number }) => {
  const shownHours = useCountUp(completedHours);
  const percent = totalHours === 0 ? 0 : Math.min(Math.round((completedHours / totalHours) * 100), 100);
  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <div className="text-text-main text-[26px] leading-[1.3] font-semibold tabular-nums">
        {shownHours}
        <span className="text-text-sub ml-1 text-[14px] font-medium">/ {totalHours}시간</span>
      </div>
      <div>
        <div className="bg-bg-regular h-2 w-full overflow-hidden rounded-full">
          <div className="animate-grow-x bg-brand-main h-full rounded-full" style={{ width: `${percent}%` }} />
        </div>
        <p className="text-caption-1 text-text-info mt-2">이수한 훈련시간</p>
      </div>
    </div>
  );
};

interface StatusTileProps {
  counts: { status: ProgressStatusEnum; count: number; barClassName: string }[];
}
/** 작성 상태별 주차 수를 숫자 셋과 비율 막대 하나로 보여줘요. */
const StatusTile = ({ counts }: StatusTileProps) => {
  const total = counts.reduce((sum, item) => sum + item.count, 0);
  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <dl className="divide-line-light grid grid-cols-3 divide-x">
        {counts.map((item) => (
          <div key={item.status} className="px-4 first:pl-0">
            <dt className="text-caption-1 text-text-info flex items-center gap-1.5">
              <span aria-hidden className={`h-2 w-2 rounded-full ${item.barClassName}`} />
              {ProgressStatusLabel[item.status]}
            </dt>
            <dd className="text-text-main mt-1 text-[22px] leading-[1.3] font-semibold tabular-nums">
              {item.count}
              <span className="text-text-sub ml-0.5 text-[13px] font-medium">주</span>
            </dd>
          </div>
        ))}
      </dl>
      <div className="flex h-2 w-full gap-0.5 overflow-hidden rounded-full" aria-hidden>
        {counts.map((item) => (
          <div
            key={item.status}
            className={`animate-grow-x h-full ${item.barClassName}`}
            style={{ width: total ? `${(item.count / total) * 100}%` : 0 }}
          />
        ))}
      </div>
    </div>
  );
};

interface ShortcutTileProps {
  index: number;
  Icon: LucideIcon;
  title: string;
  description: string;
  to: string;
}
/** 칸 전체가 버튼인 바로가기 칸 */
const ShortcutTile = ({ index, Icon, title, description, to }: ShortcutTileProps) => {
  const navigate = useNavigate();
  return (
    <Button
      onClick={() => navigate(to, { viewTransition: true })}
      className="shadow-icon-card animate-rise group bg-bg-white hover:bg-bg-regular flex min-h-[140px] min-w-0 flex-col justify-between rounded-2xl p-5 text-left"
      style={stagger(index)}
    >
      <span className="flex w-full items-start justify-between">
        <span className="bg-brand-subtle text-icon-brand flex h-10 w-10 items-center justify-center rounded-xl">
          <Icon size={20} strokeWidth={1.5} />
        </span>
        <ArrowUpRight
          size={20}
          strokeWidth={1.5}
          className="ease-spring text-icon-info transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
      <span className="min-w-0">
        <span className="text-text-main block text-[15px] font-semibold">{title}</span>
        <span className="text-caption-1 text-text-info mt-0.5 block truncate">{description}</span>
      </span>
    </Button>
  );
};

export default DashboardPage;

import { useFetchLmsMain, useFetchLmsProgress } from "@src/api/endpoints/lms";
import { useFetchMyCourseList } from "@src/api/endpoints/my";
import { Card } from "@src/components/base/Card";
import { Skeleton } from "@src/components/base/Skeleton";
import { Page } from "@src/components/layout/Page";
import { NoticeList, ViewAllLink } from "@src/components/widget/NoticeWidget";
import { useState } from "react";
import { useParams } from "react-router";
import CourseInfo from "./components/section/CourseInfo";
import { WeekFilter, WeekFilterKey, WeekGrid } from "./components/section/Curriculum";
import FinalResultLink from "./components/section/FinalResultLink";

const LearningLog = () => {
  const params = useParams<{ id: string }>();

  const { data: courseData, isSuccess: isCourseLoaded, isLoading: isCourseLoading } = useFetchMyCourseList();
  // 주소에 과목이 없으면 수강 목록의 첫 과목을 보여줘요.
  const lmsId = params.id ?? courseData?.courseList[0]?.lmsId;

  const { data: progressData, isSuccess: isProgressLoaded, isLoading: isProgressLoading } = useFetchLmsProgress({ lmsId: lmsId! }, isCourseLoaded);
  const { data, isLoading: isMainLoading } = useFetchLmsMain({ id: lmsId! }, isCourseLoaded && isProgressLoaded);

  const isLoading = isCourseLoading || isProgressLoading || isMainLoading;
  const [filter, setFilter] = useState<WeekFilterKey>("all");
  const noticeLink = `/community/course/${lmsId ?? ""}`;

  return (
    <>
      <title>{`학습일지 - ${data?.courseName ?? "K-dual"}`}</title>
      <Page.Root>
        <CourseInfo lmsId={lmsId} lmsData={data} progressStatus={progressData?.progress} isLoading={isLoading} />

        {/*
          PC는 왼쪽 좁은 단에 필터와 바로가기, 오른쪽 넓은 단에 주차 카드를 둬요.
          모바일은 필터, 주차 카드, 바로가기 순서로 쌓여요. 그래서 왼쪽 단을 필터와 바로가기 두 칸으로 나눠 놨어요.
        */}
        <div className="mt-8 md:grid md:grid-cols-[232px_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-6">
          <div className="animate-rise min-w-0 md:col-start-1 md:row-start-1">
            <h2 className="text-title-4 mb-3 font-semibold text-text-main">주차별 학습일지</h2>
            <WeekFilter value={filter} onChange={setFilter} weekSchedules={data?.weeklySchedule} progressStatus={progressData?.progress} />
          </div>

          <div className="mt-4 min-w-0 md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0">
            <WeekGrid lmsId={lmsId} filter={filter} weekSchedules={data?.weeklySchedule} progressStatus={progressData?.progress} isLoading={isLoading} />
          </div>

          <div className="animate-rise mt-8 flex min-w-0 flex-col gap-3 md:col-start-1 md:row-start-2 md:mt-6">
            {isLoading ? (
              <Skeleton className="h-40 w-full rounded-xl" />
            ) : (
              <>
                {lmsId !== undefined && <FinalResultLink lmsId={lmsId} />}
                <Card.Root className="p-2">
                  <div className="flex items-center justify-between gap-2 px-3 pt-2 pb-1">
                    <h2 className="text-body-2 font-semibold text-text-main">교과 공지</h2>
                    <ViewAllLink to={noticeLink} />
                  </div>
                  <NoticeList
                    noticeList={data?.noticeList ?? []}
                    viewAllLink={noticeLink}
                    lmsId={lmsId}
                    layout="stacked"
                    emptyMessage="새 교과공지가 올라오면 여기에 보여드릴게요."
                  />
                </Card.Root>
              </>
            )}
          </div>
        </div>
      </Page.Root>
    </>
  );
};

export default LearningLog;

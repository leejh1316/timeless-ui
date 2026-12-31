import { useFetchLmsMain, useFetchLmsProgress } from "@src/api/endpoints/lms";
import { useFetchMyCourseList } from "@src/api/endpoints/my";
import { Skeleton } from "@src/components/base/Skeleton";
import { Page } from "@src/components/layout/Page";
import CourseOverviewWidget from "@src/components/widget/CourseOverviewWidget";
import CourseSwitcher from "@src/components/widget/CourseSwitcher";
import NoticeWidget from "@src/components/widget/NoticeWidget";
import { useParams } from "react-router";
import CourseInfo from "./components/section/CourseInfo";
import Curriculum from "./components/section/Curriculum";
import FinalResultLink from "./components/section/FinalResultLink";

const LearningLog = () => {
  const params = useParams<{ id: string }>();

  const { data: courseData, isSuccess: isCourseLoaded, isLoading: isCourseLoading } = useFetchMyCourseList();
  // 주소에 과목이 없으면 수강 목록의 첫 과목을 보여줘요.
  const lmsId = params.id ?? courseData?.courseList[0]?.lmsId;

  const { data: progressData, isSuccess: isProgressLoaded, isLoading: isProgressLoading } = useFetchLmsProgress({ lmsId: lmsId! }, isCourseLoaded);
  const { data, isLoading: isMainLoading } = useFetchLmsMain({ id: lmsId! }, isCourseLoaded && isProgressLoaded);

  const isLoading = isCourseLoading || isProgressLoading || isMainLoading;

  return (
    <>
      <title>{`학습일지 - ${data?.courseName ?? "K-dual"}`}</title>
      <Page.Root>
        <div className="animate-rise pt-4 md:pt-8">
          <CourseSwitcher courseName={isLoading ? undefined : data?.courseName} activeId={lmsId} />
        </div>
        {(isLoading || (isProgressLoaded && isCourseLoaded)) && (
          // 모바일은 과목 정보, 학습일정, 나머지 순서로 쌓고, PC는 학습일정을 왼쪽 단에 길게 둬요.
          <Page.Grid className="md:grid-rows-[auto_1fr]">
            <div className="min-w-0 md:col-start-2 md:row-start-1">
              <CourseInfo lmsData={data} isLoading={isLoading} />
            </div>
            <div className="min-w-0 md:col-start-1 md:row-span-2 md:row-start-1">
              <Curriculum weekSchedules={data?.weeklySchedule} progressStatus={progressData?.progress} isLoading={isLoading} />
            </div>
            <div className="min-w-0 md:col-start-2 md:row-start-2">
              {isLoading ? (
                <Skeleton className="mt-10 h-40 w-full rounded-xl" />
              ) : (
                <>
                  {lmsId !== undefined && <FinalResultLink lmsId={lmsId} />}
                  <Page.Section title="작성 진행률">
                    <CourseOverviewWidget lmsId={lmsId ?? -1} />
                  </Page.Section>
                  <NoticeWidget
                    title="교과 공지"
                    noticeList={data?.noticeList ?? []}
                    viewAllLink={`/community/course/${lmsId ?? ""}`}
                    lmsId={lmsId}
                    emptyMessage="새 교과공지가 올라오면 여기에 보여드릴게요."
                  />
                </>
              )}
            </div>
          </Page.Grid>
        )}
      </Page.Root>
    </>
  );
};

export default LearningLog;

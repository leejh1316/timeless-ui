import { useFetchHome } from "@src/api/endpoints/home";
import { useFetchLmsMain } from "@src/api/endpoints/lms";
import { useFetchMyCourseList, useFetchMyInfo } from "@src/api/endpoints/my";
import { Card } from "@src/components/base/Card";
import { Page } from "@src/components/layout/Page";
import CourseOverviewWidget from "@src/components/widget/CourseOverviewWidget";
import { CourseList, SemesterSelect, useMyCourse } from "@src/components/widget/MyCourseWidget";
import NoticeWidget from "@src/components/widget/NoticeWidget";
import DashboardSkeleton from "./components/loading/DashboardSkeleton";
import CurrentWeekReport from "./components/section/CurrentWeekReport";
import GreetingSection from "./components/section/GreetingSection";

const DashboardPage = () => {
  const { data: myInfoData, isSuccess: isMyInfoLoaded, isLoading: isMyInfoLoading } = useFetchMyInfo();
  const { isSuccess: isHomeLoaded, data: homeData, isLoading: isHomeLoading } = useFetchHome();
  const { data: courseData, isSuccess: isCourseLoaded, isLoading: isCourseLoading } = useFetchMyCourseList();
  const firstLmsId = courseData?.courseList[0]?.lmsId;
  const {
    data: learningMainData,
    isSuccess: isLearningMainLoaded,
    isLoading: isLearningMainLoading,
  } = useFetchLmsMain({ id: firstLmsId! }, firstLmsId !== undefined);
  const courseState = useMyCourse(courseData);

  const isLoading = isMyInfoLoading || isHomeLoading || isCourseLoading || isLearningMainLoading;
  const isLoaded = isMyInfoLoaded && isHomeLoaded && isCourseLoaded && isLearningMainLoaded;
  return (
    <>
      <title>홈 - K-dual</title>
      {isLoading && <DashboardSkeleton />}
      {isLoaded && (
        <Page.Root>
          <GreetingSection userName={myInfoData?.name ?? ""} currentWeek={learningMainData?.progressInfo?.currentWeek ?? 0} />
          <Page.Grid>
            <div className="min-w-0">
              <Page.Section className="mt-6! md:mt-8!">
                <CurrentWeekReport
                  schedule={learningMainData!.weeklySchedule[Math.max(learningMainData!.progressInfo.currentWeek - 1, 0)]}
                  courseId={firstLmsId}
                  courseName={learningMainData?.courseName}
                />
              </Page.Section>
              {/* 모바일에서는 진행률을 이번 주 학습일지 바로 아래에 보여줘요. PC에서는 오른쪽 단에 있어요. */}
              <Page.Section title="학습 진행률" className="md:hidden">
                <CourseOverviewWidget lmsId={firstLmsId ?? -1} />
              </Page.Section>
              <Page.Section title="수강 과목" action={<SemesterSelect state={courseState} />}>
                <Card.Root>
                  <CourseList state={courseState} />
                </Card.Root>
              </Page.Section>
              <NoticeWidget noticeList={homeData?.noticeList ?? []} viewAllLink="/community" />
            </div>
            <div className="hidden min-w-0 md:block">
              <div className="sticky top-20">
                <Page.Section title="학습 진행률" className="mt-8!">
                  <CourseOverviewWidget lmsId={firstLmsId ?? -1} />
                </Page.Section>
              </div>
            </div>
          </Page.Grid>
        </Page.Root>
      )}
    </>
  );
};

export default DashboardPage;

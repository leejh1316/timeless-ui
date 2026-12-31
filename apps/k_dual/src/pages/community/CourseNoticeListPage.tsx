import { useFetchBoardList } from "@src/api/endpoints/community";
import { useFetchLmsMain } from "@src/api/endpoints/lms";
import { useFetchMyCourseList } from "@src/api/endpoints/my";
import { Card } from "@src/components/base/Card";
import { Page } from "@src/components/layout/Page";
import CourseSwitcher from "@src/components/widget/CourseSwitcher";
import { communityPath } from "@src/utils/communityPath";
import { useParams } from "react-router";
import CommunityTabs from "./components/CommunityTabs";
import PostList from "./components/PostList";

const CourseNoticeListPage = () => {
  const params = useParams<{ lmsId: string }>();

  const { data: courseData, isLoading: isCourseLoading, isError: isCourseError } = useFetchMyCourseList();
  // 주소에 과목이 없으면 수강 목록의 첫 과목을 보여줘요.
  const lmsId = params.lmsId ?? courseData?.courseList[0]?.lmsId;

  const { data: lmsData, isLoading: isMainLoading, isError: isMainError } = useFetchLmsMain({ id: lmsId! }, lmsId !== undefined);
  const boardId = lmsData?.noticeBoardId ?? "";
  const { data, isLoading: isListLoading, isError: isListError } = useFetchBoardList(boardId, boardId !== "");

  const isLoading = isCourseLoading || isMainLoading || isListLoading;
  const isError = isCourseError || isMainError || isListError;
  const hasNoCourse = !isCourseLoading && !isCourseError && lmsId === undefined;
  const hasNoBoard = lmsData !== undefined && boardId === "";

  const emptyMessage = hasNoCourse
    ? "수강 중인 과목을 찾지 못했어요. 과목 이름을 눌러 다른 학기를 선택해보세요."
    : hasNoBoard
      ? "이 과목에는 교과공지 게시판이 없어요."
      : "새 교과공지가 올라오면 여기에 보여드릴게요.";

  return (
    <>
      <title>{`교과공지 - ${lmsData?.courseName ?? "K-dual"}`}</title>
      <Page.Root>
        <Page.Header title="커뮤니티" />
        <div className="animate-rise mt-4">
          <CommunityTabs active="course" />
        </div>
        <Page.Section className="mt-5!">
          <CourseSwitcher
            compact
            courseName={isCourseLoading || isMainLoading ? undefined : (lmsData?.courseName ?? "과목 선택")}
            activeId={lmsId}
            getCoursePath={communityPath.courseNoticeList}
          />
          <Card.Root className="mt-3 p-2">
            <PostList
              items={data?.items}
              isLoading={isLoading}
              isError={isError}
              getPostPath={(id) => communityPath.courseNoticeDetail(lmsId!, boardId, id)}
              emptyMessage={emptyMessage}
              errorMessage="교과공지를 불러오지 못했어요. 잠시 후 다시 시도해주세요."
            />
          </Card.Root>
        </Page.Section>
      </Page.Root>
    </>
  );
};

export default CourseNoticeListPage;

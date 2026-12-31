import { useFetchBoardList } from "@src/api/endpoints/community";
import { useFetchLmsMain } from "@src/api/endpoints/lms";
import { useFetchMyCourseList } from "@src/api/endpoints/my";
import { Button } from "@src/components/base/Button";
import { Card } from "@src/components/base/Card";
import { Skeleton } from "@src/components/base/Skeleton";
import { Page } from "@src/components/layout/Page";
import MyCourseWidget from "@src/components/widget/MyCourseWidget";
import { communityPath } from "@src/utils/communityPath";
import { Modal } from "@timeless-ui/react";
import { SendToBack } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router";
import CommunityTabs from "./components/CommunityTabs";
import PostList from "./components/PostList";

const CourseNoticeListPage = () => {
  const params = useParams<{ lmsId: string }>();
  const [modalOpen, setModalOpen] = useState(false);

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
    ? "수강 중인 과목을 찾지 못했어요. 과목변경에서 다른 학기를 선택해보세요."
    : hasNoBoard
      ? "이 과목에는 교과공지 게시판이 없어요."
      : "등록된 교과공지가 아직 없어요.";

  return (
    <>
      <title>{`교과공지 - ${lmsData?.courseName ?? "K-dual"}`}</title>
      <Page.Root className="mt-6 space-y-4 md:mt-10 md:space-y-6">
        <Page.Section>
          <Page.Content>
            <h2 className="text-xl font-bold md:text-2xl">커뮤니티</h2>
          </Page.Content>
        </Page.Section>
        <Page.Section>
          <Page.Content>
            <Card.Root className="w-full py-6 hover:shadow-sm md:py-8">
              <CommunityTabs active="course" />
              <Card.Header className="mt-4 flex items-center justify-between gap-4 px-5 md:mt-6 md:px-8">
                <div className="min-w-0">
                  <Card.Title>교과 공지</Card.Title>
                  <div className="mt-1 truncate text-sm text-gray-500">
                    {isCourseLoading || isMainLoading ? <Skeleton className="h-5 w-40 rounded-md" /> : lmsData?.courseName}
                  </div>
                </div>
                <Modal.Root open={modalOpen} onOpenChange={setModalOpen}>
                  <Modal.Trigger asChild>
                    <Button color="primary" className="shrink-0 rounded-xl! px-4 py-2.5 text-sm font-bold">
                      <div className="flex items-center justify-center">
                        <SendToBack size={16} className="mr-2" aria-hidden />
                        과목변경
                      </div>
                    </Button>
                  </Modal.Trigger>
                  <Modal.Portal>
                    <Modal.Overlay className="inset-0 z-40 bg-black/50 transition-opacity data-[status=close]:opacity-0 data-[status=open]:opacity-100" />
                    <Modal.Content className="fixed top-1/2 left-1/2 z-40 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-[calc(100vw-2rem)] max-w-3xl rounded-lg">
                        <MyCourseWidget
                          title="수강선택"
                          defaultCourseData={courseData}
                          className="min-h-[340px]"
                          getCoursePath={communityPath.courseNoticeList}
                          onNavigate={() => setModalOpen(false)}
                        />
                      </div>
                    </Modal.Content>
                  </Modal.Portal>
                </Modal.Root>
              </Card.Header>

              <div className="px-2 md:px-5">
                <PostList
                  items={data?.items}
                  isLoading={isLoading}
                  isError={isError}
                  getPostPath={(id) => communityPath.courseNoticeDetail(lmsId!, boardId, id)}
                  emptyMessage={emptyMessage}
                  errorMessage="교과공지를 불러오지 못했어요. 잠시 후 다시 시도해주세요."
                />
              </div>
            </Card.Root>
          </Page.Content>
        </Page.Section>
      </Page.Root>
    </>
  );
};

export default CourseNoticeListPage;

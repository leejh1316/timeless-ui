import { QUERY_KEY } from "@src/api/_queryKey";
import { useFetchBoardDetail, useFetchBoardList } from "@src/api/endpoints/community";
import { useFetchLmsMain } from "@src/api/endpoints/lms";
import { Card } from "@src/components/base/Card";
import { Page } from "@src/components/layout/Page";
import { communityPath } from "@src/utils/communityPath";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { useParams } from "react-router";
import PostDetailView from "./components/PostDetailView";
import PostList from "./components/PostList";

const CourseNoticeDetailPage = () => {
  const { lmsId = "", boardId = "", postNo = "" } = useParams<{ lmsId: string; boardId: string; postNo: string }>();
  const queryClient = useQueryClient();

  const { data, isLoading, isError, isSuccess } = useFetchBoardDetail({ boardId, postNo });
  const { data: lmsData } = useFetchLmsMain({ id: lmsId });
  const { data: listData, isLoading: isListLoading, isError: isListError } = useFetchBoardList(boardId, boardId !== "");

  // 상세를 열면 서버에서 읽음 처리와 조회수가 바뀌어요. 아래 목록에 바로 반영되도록 목록을 다시 조회해요.
  useEffect(() => {
    if (isSuccess) queryClient.invalidateQueries({ queryKey: [QUERY_KEY.COMMUNITY_BOARD_LIST, boardId] });
  }, [isSuccess, boardId, postNo, queryClient]);

  return (
    <>
      <title>{`${data?.title ?? "교과공지"} - K-dual`}</title>
      <Page.Root className="mt-6 md:mt-10">
        <Page.Section>
          <Page.Content className="flex flex-col gap-4 md:gap-6">
            <PostDetailView
              post={data}
              isLoading={isLoading}
              isError={isError}
              category={lmsData?.courseName ? `교과 공지 · ${lmsData.courseName}` : "교과 공지"}
              listPath={communityPath.courseNoticeList(lmsId)}
              getPostPath={(id) => communityPath.courseNoticeDetail(lmsId, boardId, id)}
            />
            <Card.Root className="w-full py-6 hover:shadow-sm md:py-8">
              <Card.Header className="mb-2 px-5 md:px-8">
                <Card.Title>교과 공지 목록</Card.Title>
              </Card.Header>
              <div className="px-2 md:px-5">
                <PostList
                  items={listData?.items}
                  isLoading={isListLoading}
                  isError={isListError}
                  activeId={postNo}
                  getPostPath={(id) => communityPath.courseNoticeDetail(lmsId, boardId, id)}
                  emptyMessage="등록된 교과공지가 아직 없어요."
                  errorMessage="교과공지 목록을 불러오지 못했어요. 잠시 후 다시 시도해주세요."
                />
              </div>
            </Card.Root>
          </Page.Content>
        </Page.Section>
      </Page.Root>
    </>
  );
};

export default CourseNoticeDetailPage;

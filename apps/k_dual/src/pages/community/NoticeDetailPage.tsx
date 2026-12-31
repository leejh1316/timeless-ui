import { QUERY_KEY } from "@src/api/_queryKey";
import { useFetchNoticeDetail, useFetchNoticeFiles } from "@src/api/endpoints/community";
import { Page } from "@src/components/layout/Page";
import { communityPath } from "@src/utils/communityPath";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { useParams } from "react-router";
import PostDetailView from "./components/PostDetailView";

const NoticeDetailPage = () => {
  const { id = "" } = useParams<{ id: string }>();
  const queryClient = useQueryClient();

  const { data, isLoading, isError, isSuccess } = useFetchNoticeDetail(id);
  const fileGroupNo = data?.fileGroupNo ?? "";
  const { data: files, isLoading: isFilesLoading, isError: isFilesError } = useFetchNoticeFiles(fileGroupNo, fileGroupNo !== "");

  // 상세를 열면 서버에서 읽음 처리와 조회수가 바뀌어요. 목록으로 돌아갔을 때 다시 조회하도록 표시해요.
  useEffect(() => {
    if (isSuccess) queryClient.invalidateQueries({ queryKey: [QUERY_KEY.COMMUNITY_NOTICE_LIST], refetchType: "none" });
  }, [isSuccess, id, queryClient]);

  return (
    <>
      <title>{`${data?.title ?? "공지사항"} - K-dual`}</title>
      <Page.Root className="mt-6 md:mt-10">
        <Page.Section>
          <Page.Content>
            <PostDetailView
              post={data}
              isLoading={isLoading}
              isError={isError}
              category="전체 공지"
              listPath={communityPath.noticeList()}
              getPostPath={communityPath.noticeDetail}
              files={fileGroupNo ? (files ?? []) : undefined}
              isFilesLoading={isFilesLoading}
              isFilesError={isFilesError}
            />
          </Page.Content>
        </Page.Section>
      </Page.Root>
    </>
  );
};

export default NoticeDetailPage;

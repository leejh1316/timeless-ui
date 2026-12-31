export const communityPath = {
  noticeList: () => "/community",
  noticeDetail: (id: string) => `/community/notice/${id}`,
  courseNoticeList: (lmsId?: number | string) => (lmsId === undefined ? "/community/course" : `/community/course/${lmsId}`),
  courseNoticeDetail: (lmsId: number | string, boardId: string, postNo: string) => `/community/course/${lmsId}/${boardId}/${postNo}`,
};

/**
 * K-Dual 공지 링크를 앱 안의 상세 경로로 바꿔요.
 *
 * 교과공지 링크는 과목 id가 있어야 바꿀 수 있어요. 바꿀 수 없는 링크는 `null`을 반환해요.
 *
 * @example
 * toCommunityPath("/HelpDesk/Detail/1471") // "/community/notice/1471"
 * toCommunityPath("/BBS/Board/Read/S76129C746804/49738", 74680) // "/community/course/74680/S76129C746804/49738"
 */
export const toCommunityPath = (link: string, lmsId?: number | string): string | null => {
  const notice = link.match(/\/HelpDesk\/Detail\/(\d+)/i);
  if (notice) return communityPath.noticeDetail(notice[1]);

  const board = link.match(/\/BBS\/Board\/(?:Read|Detail)\/([^/?]+)\/(\d+)/i);
  if (board && lmsId !== undefined) return communityPath.courseNoticeDetail(lmsId, board[1], board[2]);

  return null;
};

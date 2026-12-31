import { makeQueryApi } from "@src/hooks/useApiHook";
import { parseHtml } from "@src/utils/parseHtml";
import { devLog } from "@src/utils/common";
import { getMockMode } from "@src/config/mock";
import { keepPreviousData } from "@tanstack/react-query";
import { api } from "../axios";
import { QUERY_KEY } from "../_queryKey";
import { POST_DETAIL_SCHEMA, POST_LIST_SCHEMA, PostDetail, PostFile, PostList } from "../schema/community/post";

import postListMock from "../mock/community/post-list.json";
import postDetailMock from "../mock/community/post-detail.json";

const mockDelay = () => new Promise((resolve) => setTimeout(resolve, 600));

const parseList = (html: string): PostList => {
  const data = parseHtml(html, POST_LIST_SCHEMA);
  // 게시물이 없을 때 내려오는 안내 행처럼 글 링크가 없는 행은 제외해요.
  return { ...data, items: data.items.filter((item) => item.id) };
};

const parseDetail = (html: string): PostDetail => {
  const data = parseHtml(html, POST_DETAIL_SCHEMA);
  // 권한이 없거나 삭제된 글은 200 응답으로 다른 문서가 내려와서 제목으로 구분해요.
  if (!data.title) throw new Error("게시물 문서가 아니에요.");
  return data;
};

// ==================== 전체 공지사항 목록 조회 ====================
export const NOTICE_SEARCH_TYPES = [
  { value: "NoticeTitle", label: "제목" },
  { value: "NoticeContents", label: "내용" },
  { value: "HangulName", label: "이름" },
  { value: "UserID", label: "아이디" },
] as const;
export type NoticeSearchType = (typeof NOTICE_SEARCH_TYPES)[number]["value"];

export interface NoticeListPayload {
  searchType: NoticeSearchType;
  keyword: string;
  page: number;
}
const noticeList = async (payload: NoticeListPayload): Promise<PostList> => {
  try {
    if (getMockMode()) {
      await mockDelay();
      return postListMock as PostList;
    }
    const response = await api.get<string>("HelpDesk/NoticeList", {
      params: {
        SearchType: payload.searchType,
        NoticeTitle: payload.keyword,
        // 서버가 페이지당 10건으로 고정하고 있어서 다른 값을 보내도 적용되지 않아요.
        pagerowsize: 10,
        PageNum: payload.page,
      },
    });
    const data = parseList(response.data);
    devLog("Notice List Data Fetched:", data);
    return data;
  } catch {
    throw new Error("공지사항 목록을 불러오는데 실패했습니다.");
  }
};
export const useFetchNoticeList = makeQueryApi((payload: NoticeListPayload) => noticeList(payload), {
  queryKey: (payload) => [QUERY_KEY.COMMUNITY_NOTICE_LIST, payload.searchType, payload.keyword, payload.page],
  config: { placeholderData: keepPreviousData },
});

// ==================== 전체 공지사항 상세 조회 ====================
const noticeDetail = async (id: string): Promise<PostDetail> => {
  try {
    if (getMockMode()) {
      await mockDelay();
      return postDetailMock as PostDetail;
    }
    const response = await api.get<string>(`HelpDesk/Detail/${id}`);
    const data = parseDetail(response.data);
    devLog("Notice Detail Data Fetched:", data);
    return data;
  } catch {
    throw new Error("공지사항을 불러오는데 실패했습니다.");
  }
};
export const useFetchNoticeDetail = makeQueryApi((id: string) => noticeDetail(id), {
  queryKey: (id) => [QUERY_KEY.COMMUNITY_NOTICE_DETAIL, id],
});

// ==================== 전체 공지사항 첨부파일 목록 조회 ====================
interface FileListResponseItem {
  FileNo: number;
  OriginFileName: string;
  FileSize: number;
}
const noticeFiles = async (groupNo: string): Promise<PostFile[]> => {
  try {
    if (getMockMode()) {
      return [];
    }
    const response = await api.post<FileListResponseItem[] | string>("HelpDesk/FileList", new URLSearchParams({ groupno: groupNo }), {
      headers: { Accept: "application/json, text/javascript, */*; q=0.01", "X-Requested-With": "XMLHttpRequest" },
    });
    const list: FileListResponseItem[] = typeof response.data === "string" ? JSON.parse(response.data) : response.data;
    if (!Array.isArray(list)) throw new Error("파일 목록 응답이 아니에요.");
    return list.map((file) => ({
      name: file.OriginFileName,
      link: `/Common/FileDownLoad/${file.FileNo}`,
      size: file.FileSize,
    }));
  } catch {
    throw new Error("첨부파일 목록을 불러오는데 실패했습니다.");
  }
};
export const useFetchNoticeFiles = makeQueryApi((groupNo: string, enable: boolean = true) => noticeFiles(groupNo), {
  queryKey: (groupNo) => [QUERY_KEY.COMMUNITY_NOTICE_FILES, groupNo],
  config: (_, enable) => ({ enabled: enable }),
});

// ==================== 교과공지 목록 조회 ====================
const boardList = async (boardId: string): Promise<PostList> => {
  try {
    if (getMockMode()) {
      await mockDelay();
      return postListMock as PostList;
    }
    const response = await api.get<string>(`BBS/Board/List/${boardId}`);
    const data = parseList(response.data);
    devLog("Board List Data Fetched:", data);
    return data;
  } catch {
    throw new Error("교과공지 목록을 불러오는데 실패했습니다.");
  }
};
export const useFetchBoardList = makeQueryApi((boardId: string, enable: boolean = true) => boardList(boardId), {
  queryKey: (boardId) => [QUERY_KEY.COMMUNITY_BOARD_LIST, boardId],
  config: (_, enable) => ({ enabled: enable }),
});

// ==================== 교과공지 상세 조회 ====================
export interface BoardDetailPayload {
  boardId: string;
  postNo: string;
}
const boardDetail = async (payload: BoardDetailPayload): Promise<PostDetail> => {
  try {
    if (getMockMode()) {
      await mockDelay();
      return postDetailMock as PostDetail;
    }
    // BBS/Board/Read는 작성자 여부를 확인한 뒤 Detail로 리다이렉트해요. 조회만 하므로 Detail을 바로 호출해요.
    const response = await api.get<string>(`BBS/Board/Detail/${payload.boardId}/${payload.postNo}`);
    const data = parseDetail(response.data);
    devLog("Board Detail Data Fetched:", data);
    return data;
  } catch {
    throw new Error("교과공지를 불러오는데 실패했습니다.");
  }
};
export const useFetchBoardDetail = makeQueryApi((payload: BoardDetailPayload) => boardDetail(payload), {
  queryKey: (payload) => [QUERY_KEY.COMMUNITY_BOARD_DETAIL, payload.boardId, payload.postNo],
});

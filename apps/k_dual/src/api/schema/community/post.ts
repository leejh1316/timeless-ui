import { ScrapeSchema } from "@src/utils/scraper";

// 전체 공지사항(HelpDesk)과 교과공지(BBS/Board)는 목록과 상세의 표 구조가 같아서 스키마를 함께 써요.

type PostListItem = {
  id: string;
  title: string;
  author: string;
  regDate: string;
  views: string;
  isRead: boolean;
  isPinned: boolean;
  hasFile: boolean;
};
interface PostList {
  items: PostListItem[];
  currentPage: number;
  totalPages: number;
}

type PostFile = {
  name: string;
  link: string;
  size: number;
};
type AdjacentPost = {
  id: string;
  title: string;
};
interface PostDetail {
  title: string;
  author: string;
  regDate: string;
  contentHtml: string;
  /** 첨부파일 묶음 번호. 전체 공지사항은 파일 목록을 이 번호로 따로 조회해요. 첨부가 없으면 빈 문자열이에요. */
  fileGroupNo: string;
  /** 상세 문서에 바로 들어 있는 첨부파일. 교과공지에서만 채워져요. */
  files: PostFile[];
  adjacent: {
    prev: AdjacentPost | null;
    next: AdjacentPost | null;
  };
}

const lastPathSegment = (href: string | null | undefined) => href?.split("?")[0].split("/").pop() ?? "";

const POST_LIST_SCHEMA: ScrapeSchema<PostList> = {
  items: {
    listItem: ".tbl_sty02 tbody tr:nth-child(n+2)", // 첫 번째 tr(헤더) 제외
    data: {
      id: {
        selector: "td.left a",
        transform: (el) => lastPathSegment(el?.getAttribute("href")),
      },
      title: "td.left a",
      author: "td:nth-child(5)",
      regDate: "td:nth-child(6)",
      views: "td:nth-child(7)",
      isRead: {
        selector: "td:nth-child(2) img",
        transform: (el) => el?.getAttribute("src")?.includes("read_on") ?? false,
      },
      isPinned: {
        selector: ":scope",
        transform: (el) => (el?.classList.contains("hightestFix") || el?.classList.contains("fixedrow")) ?? false,
      },
      hasFile: {
        selector: ".down_btn, .down_btn2",
        transform: (el) => el !== null,
      },
    },
  },
  currentPage: {
    selector: ".k_page_area a.on",
    transform: (el) => Number(el?.textContent) || 1,
  },
  totalPages: {
    selector: ".k_page_area",
    transform: (el) => {
      const current = Number(el?.querySelector("a.on")?.textContent) || 1;
      const linked = Array.from(el?.querySelectorAll("a[href]") ?? []).map((a) => {
        const match = a.getAttribute("href")?.match(/PageNum=(\d+)/i);
        return match ? Number(match[1]) : 0;
      });
      return Math.max(current, ...linked);
    },
  },
};

const POST_DETAIL_SCHEMA: ScrapeSchema<PostDetail> = {
  title: ".tbl_sty03 tr:nth-child(1) td",
  author: ".tbl_sty03 tr:nth-child(2) td:nth-child(2)",
  regDate: {
    selector: ".tbl_sty03 tr:nth-child(2) td:nth-child(4)",
    // "2026-12-14&nbsp;&nbsp;&nbsp;03:53:32" -> "2026-12-14 03:53:32"
    transform: (el) => el?.textContent?.replace(/\s+/g, " ").trim() ?? "",
  },
  contentHtml: {
    selector: ".tbl_sty03 td.height",
    transform: (el) => el?.innerHTML ?? "",
  },
  fileGroupNo: {
    selector: ".tbl_sty03 .inputfile .down_btn",
    attr: "title",
  },
  files: {
    listItem: ".tbl_sty03 .inputfile a[href*='FileDownLoad']",
    data: {
      name: ":scope",
      link: {
        selector: ":scope",
        attr: "href",
      },
      size: {
        selector: ":scope",
        // 파일 크기는 링크 바로 뒤 텍스트에 "(587578)"처럼 바이트 단위로 붙어 있어요.
        transform: (el) => Number(el?.nextSibling?.textContent?.match(/\((\d+)\)/)?.[1]) || 0,
      },
    },
  },
  adjacent: {
    selector: ".tbl_sty05",
    transform: (el) => {
      const find = (label: string): AdjacentPost | null => {
        const row = Array.from(el?.querySelectorAll("tr") ?? []).find((tr) => tr.querySelector("th")?.textContent?.includes(label));
        const link = row?.querySelector("td a[href]");
        const id = lastPathSegment(link?.getAttribute("href"));
        return link && id ? { id, title: link.textContent?.trim() ?? "" } : null;
      };
      return { prev: find("이전"), next: find("다음") };
    },
  },
};

export { POST_LIST_SCHEMA, POST_DETAIL_SCHEMA };
export type { PostList, PostListItem, PostDetail, PostFile, AdjacentPost };

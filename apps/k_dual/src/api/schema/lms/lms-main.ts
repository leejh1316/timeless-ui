import { ScrapeSchema } from "@src/utils/scraper";
import { Semester } from "../my/my-course";
import { StatusEnum } from "@src/const/Status";
// LMS 메인 페이지
type CourseInfo = {
  departmentName: string;
  professorName: string;
  semester: string;
  credits: string;
  studentCount: string;
};
type ProgressInfo = {
  currentWeek: number;
  totalHours: number;
  completedHours: number;
};
type Notice = {
  title: string;
  regDate: string;
  link: string;
};
type Status = StatusEnum;
type WeeklySchedule = {
  week: string;
  period: string;
  title: string;
  status: Status; // 진행완료, 미진행 등
  isEvaluation: boolean; // 중간고사 / 기말고사 여부
};
interface LmsMain {
  courseName: string;
  /** 교과공지 게시판 id. 강의실 왼쪽 메뉴의 교과공지 링크에서 읽어요. 메뉴에 교과공지가 없으면 빈 문자열이에요. */
  noticeBoardId: string;
  semesterList: Semester[];
  courseInfo: CourseInfo;
  progressInfo: ProgressInfo;
  noticeList: Notice[];
  weeklySchedule: WeeklySchedule[];
}
const LMS_MAIN_SCHEMA: ScrapeSchema<LmsMain> = {
  courseName: "#k_wrap_class > div.k_container.class > div.k_right_class > div.k_cnt_top > div.k_cnt_tit > h2",
  noticeBoardId: {
    selector: ".k_class_lnb",
    transform: (el) => {
      const link = Array.from(el?.querySelectorAll(".lnbSub a") ?? []).find((a) => a.textContent?.trim() === "교과공지");
      // "/BBS/Board/List/S76129C746804" -> "S76129C746804"
      return link?.getAttribute("href")?.split("/").pop() ?? "";
    },
  },
  semesterList: {
    listItem: "#SelectTermLT option",

    data: {
      value: {
        selector: ":scope",
        attr: "value",
      },
      label: ":scope",
      isDefaultSelected: {
        selector: ":scope",
        transform: (el) => el?.hasAttribute("selected") || false,
      },
    },
  },
  courseInfo: {
    departmentName: {
      selector: ".myclass_name",
      transform: (el) => {
        const text = el?.textContent || "";
        const match = text.match(/^(.*)\((.*)\)$/);
        return match ? match[1] : text;
      },
    },
    professorName: {
      selector: ".myclass_name",
      transform: (el) => {
        const text = el?.textContent || "";
        const match = text.match(/^(.*)\((.*)\)$/);
        return match ? match[2].replace("교수님", "") : text;
      },
    },
    semester: ".myclass_room li:nth-child(1)",
    credits: ".myclass_room li:nth-child(2)",
    studentCount: ".myclass_room li:nth-child(3)",
  },
  progressInfo: {
    currentWeek: {
      selector: ".class_info .layer_th",
      transform: (el) => Number(el?.textContent) || 0,
    },
    totalHours: {
      selector: ".class_info1 .layer_total span:nth-child(1)",
      transform: (el) => Number(el?.textContent) || 0,
    },
    completedHours: {
      selector: ".class_info1 .layer_status:nth-child(3) span",
      transform: (el) => Number(el?.textContent) || 0,
    },
  },
  noticeList: {
    listItem: ".bbs_list li",
    data: {
      title: ".bbs_subj",
      regDate: ".bbs_date",
      link: {
        selector: "a",
        attr: "href",
      },
    },
  },
  weeklySchedule: {
    listItem: ".tbl_sty02 tbody tr:nth-child(n+2)", // 첫 번째 tr(헤더) 제외
    data: {
      week: "td:nth-child(1) span",
      period: {
        selector: "td:nth-child(2) .period",
        transform: (el) => el?.innerHTML.replace("<br>", " ~ ") || "",
      },
      title: "td:nth-child(3) strong",
      status: {
        selector: "td:nth-child(7) img",
        transform: (el) => {
          const altText = el?.getAttribute("alt") || "";
          if (altText.includes("진행완료")) return StatusEnum.COMPLETED;
          if (altText.includes("진행중")) return StatusEnum.IN_PROGRESS;
          return StatusEnum.NOT_STARTED;
        },
      },
      isEvaluation: {
        selector: "td:nth-child(1) div",
        transform: (el) => el?.classList.contains("case_btn") || false,
      },
    },
  },
};

export { LMS_MAIN_SCHEMA };
export type { LmsMain, WeeklySchedule, Notice, CourseInfo, ProgressInfo, Status };

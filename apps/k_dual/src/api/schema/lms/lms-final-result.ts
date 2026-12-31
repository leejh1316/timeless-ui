import { ScrapeSchema } from "@src/utils/scraper";

// LMS 프로젝트결과물(최종결과물) 페이지
type FinalResultFile = {
  link: string;
  label: string;
  fileId: string;
  /** 삭제 링크가 있을 때만 true예요. 승인된 뒤에는 서버가 삭제 링크를 내려주지 않아요. */
  canDelete: boolean;
};
type FinalResultFileGroup = {
  /** 파일 그룹 번호. 한 번도 올린 적이 없으면 "0"이에요. */
  fileGroupNo: string;
  /** 올린 파일이 없으면 null이에요. 그룹마다 파일은 하나만 올릴 수 있어요. */
  file: FinalResultFile | null;
};
/** 저장할 때 쓰는 폼 필드 이름이에요. 서버 철자(Attatch)를 그대로 써야 해요. */
type FinalResultFieldName = "fileGroupAttatch" | "fileGroupReport";

interface LmsFinalResult {
  courseName: string;
  /** 최종결과물 평가 주차. 평가 주차가 없는 과목은 0이에요. */
  week: number;
  studyInningNo: string;
  /** 저장 버튼이 있을 때만 true예요. */
  canSave: boolean;
  attachment: FinalResultFileGroup;
  report: FinalResultFileGroup;
}

const fileGroup = (fieldName: FinalResultFieldName) => ({
  selector: `.fgbox[data-fname="${fieldName}"]`,
  transform: (el: Element | null): FinalResultFileGroup => {
    const link = el?.querySelector('.fileitembox a[href*="/Common/FileDownLoad/"]');
    const href = link?.getAttribute("href") ?? "";
    return {
      fileGroupNo: el?.querySelector("input.fgno")?.getAttribute("value") || "0",
      file: href
        ? {
            link: href,
            label: link?.textContent?.trim() ?? "",
            // "/Common/FileDownLoad/375117" -> "375117"
            fileId: href.split("/").pop() ?? "",
            canDelete: !!el?.querySelector(".fileitembox a.btn_txt"),
          }
        : null,
    };
  },
});

const LMS_FINAL_RESULT_SCHEMA: ScrapeSchema<LmsFinalResult> = {
  courseName: ".k_cnt_tit h2",
  week: {
    selector: "#week",
    transform: (el) => Number(el?.getAttribute("value")) || 0,
  },
  studyInningNo: {
    selector: "#studyInningNo",
    attr: "value",
  },
  canSave: {
    selector: "#btn_save",
    transform: (el) => el !== null,
  },
  attachment: fileGroup("fileGroupAttatch"),
  report: fileGroup("fileGroupReport"),
};

export { LMS_FINAL_RESULT_SCHEMA };
export type { LmsFinalResult, FinalResultFile, FinalResultFileGroup, FinalResultFieldName };

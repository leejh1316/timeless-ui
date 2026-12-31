import { makeQueryApi } from "@src/hooks/useApiHook";
import { scrape } from "@src/utils/scraper";
import { api } from "../axios";

import { QUERY_KEY } from "../_queryKey";
import { LMS_MAIN_SCHEMA, LmsMain } from "../schema/lms/lms-main";
import { LMS_LEARNING_DETAIL_SCHEMA, LmsLearningDetail } from "../schema/lms/lms-detail";
import { parseHtml } from "@src/utils/parseHtml";
import { LMS_PROGRESS_SCHEMA, LmsProgress } from "../schema/lms/lms-progress";
import { FinalResultFieldName, FinalResultFileGroup, LMS_FINAL_RESULT_SCHEMA, LmsFinalResult } from "../schema/lms/lms-final-result";
import { devLog } from "@src/utils/common";
import { keepPreviousData, QueryFilters, useMutation, useQueryClient } from "@tanstack/react-query";
import { ProgressStatusEnum } from "@src/const/ProgressStatus";

import lmsDetailMock from "../mock/lms/lms-detail.json";
import lmsMainMock from "../mock/lms/lms-main.json";
import lmsProgressMock from "../mock/lms/lms-progress.json";
import lmsFinalResultMock from "../mock/lms/lms-final-result.json";
import { getMockMode } from "@src/config/mock";

const mockLmsMain = async (): Promise<LmsMain> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return lmsMainMock as LmsMain;
};
const mockLmsLearningDetail = async (): Promise<LmsLearningDetail> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return lmsDetailMock as LmsLearningDetail;
};
const mockLmsProgress = async (): Promise<LmsProgress> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return lmsProgressMock as LmsProgress;
};

// lmsId는 라우트 파라미터(string)와 강의 목록(number) 양쪽에서 들어와요.
// 타입이 다르면 같은 과목인데도 캐시가 갈려서 다시 로딩되므로, 키에서는 문자열로 통일해요.
const lmsQueryKey = {
  main: (lmsId: number | string) => [QUERY_KEY.LMS_MAIN, String(lmsId)],
  progress: (lmsId: number | string) => [QUERY_KEY.LMS_PROGRESS, String(lmsId)],
  learningDetail: (lmsId: number | string, week: number | string) => [QUERY_KEY.LMS_LEARNING_DETAIL, String(lmsId), String(week)],
  finalResult: (lmsId: number | string) => [QUERY_KEY.LMS_FINAL_RESULT, String(lmsId)],
};

// ====================  LMS 메인 페이지 조회 ====================
export interface MainPayload {
  id: number | string;
}
const main = async (payload: MainPayload): Promise<LmsMain> => {
  try {
    if (getMockMode()) {
      return await mockLmsMain();
    }
    const response = await api.get<string>(`LMS/LectureRoom/Main/${payload.id}`);
    const data = parseHtml(response.data, LMS_MAIN_SCHEMA);
    devLog("LMS Main Data Fetched:", data);
    return data;
  } catch (error) {
    throw new Error("LMS 메인 정보를 불러오는데 실패했습니다.");
  }
};

export const useFetchLmsMain = makeQueryApi((payload: MainPayload, enable: boolean = true) => main(payload), {
  queryKey: (payload) => lmsQueryKey.main(payload.id),
  config: (_, enable) => ({
    enabled: enable,
  }),
});

// ==================== LMS 학습활동서 상세 페이지 조회 ====================
export interface LearningDetailPayload {
  lmsId: number | string;
  week: number | string;
}
const learningDetail = async (payload: LearningDetailPayload): Promise<LmsLearningDetail> => {
  try {
    if (getMockMode()) {
      return await mockLmsLearningDetail();
    }
    const response = await api.get<string>(`LMS/LectureRoom/CourseProgressStudentEstView/${payload.lmsId}?Week=${payload.week}`);
    const data = parseHtml(response.data, LMS_LEARNING_DETAIL_SCHEMA);
    devLog("LMS Learning Detail Data Fetched:", data);
    return data;
  } catch (error) {
    throw new Error("LMS 상세 정보를 불러오는데 실패했습니다.");
  }
};

export const useFetchLmsLearningDetail = makeQueryApi((payload: LearningDetailPayload, enable: boolean = true) => learningDetail(payload), {
  queryKey: (payload) => lmsQueryKey.learningDetail(payload.lmsId, payload.week),
  config: (_, enable) => ({
    enabled: enable,
    placeholderData: keepPreviousData,
  }),
});

// ====================  LMS 학습현황 조회 ====================
export interface LmsProgressPayload {
  lmsId: number | string;
}
const getLmsProgress = async (payload: LmsProgressPayload) => {
  try {
    if (getMockMode()) {
      return await mockLmsProgress();
    }
    const response = await api.get<string>(`LMS/LectureRoom/CourseProgressStudentOX/${payload.lmsId}`);
    const data = parseHtml(response.data, LMS_PROGRESS_SCHEMA);
    devLog("LMS Progress Data Fetched:", data);
    return data;
  } catch (error) {
    throw new Error("LMS 학습현황 정보를 불러오는데 실패했습니다.");
  }
};
export const useFetchLmsProgress = makeQueryApi((payload: LmsProgressPayload, enable: boolean = true) => getLmsProgress(payload), {
  queryKey: (payload) => lmsQueryKey.progress(payload.lmsId),
  config: (_, enable) => ({
    enabled: enable,
  }),
});

// lms 저장
interface LmsSavePayload {
  "courseInningsInfo.InningNo": number | string;
  inDate: string; // yyyy-mm-dd
  trContent: string;
  impression: string;
  fileGroupNo: number | string; // 파일 그룹 번호 input의 value 값
  fileData?: File | null;
  studyInningNo: number | string;
  lmsId: number | string;
  week: number | string;
}
///LMS/LectureRoom/CourseProgressStudentEstView/66534?Week=13
const lmsSave = async (payload: LmsSavePayload) => {
  try {
    if (getMockMode()) {
      return;
    }
    const formData = new FormData();
    formData.append("courseInningsInfo.InningNo", payload["courseInningsInfo.InningNo"].toString());
    formData.append("inDate", payload.inDate);
    formData.append("trContent", payload.trContent);
    formData.append("impression", payload.impression);
    formData.append("fileGroupNo", payload.fileGroupNo.toString());
    if (payload.fileData) {
      formData.append("fileGroupNo", payload.fileData);
    }
    formData.append("studyInningNo", payload.studyInningNo.toString());
    await api.post<void>(`LMS/LectureRoom/CourseProgressStudentEstView/${payload.lmsId}?Week=${payload.week}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  } catch (error) {
    throw new Error("LMS 학습활동서 저장에 실패했습니다.");
  }
};
// 서버 판정 규칙: 내용이 250자 이상이고 소감이 있으면 작성완료, 그 외에는 부분작성이에요.
const COMPLETED_MIN_CONTENT_LENGTH = 250;
const guessProgressStatus = (payload: LmsSavePayload): ProgressStatusEnum => {
  const hasImpression = payload.impression.trim().length > 0;
  if (payload.trContent.length >= COMPLETED_MIN_CONTENT_LENGTH && hasImpression) return ProgressStatusEnum.COMPLETED;
  return ProgressStatusEnum.IN_PROGRESS;
};

export const useLmsSave = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: LmsSavePayload) => lmsSave(payload),
    onMutate: async (payload) => {
      const detailKey = lmsQueryKey.learningDetail(payload.lmsId, payload.week);
      const progressFilter: QueryFilters = { queryKey: lmsQueryKey.progress(payload.lmsId) };
      await Promise.all([queryClient.cancelQueries({ queryKey: detailKey }), queryClient.cancelQueries(progressFilter)]);

      const previousDetail = queryClient.getQueryData<LmsLearningDetail>(detailKey);
      const previousProgress = queryClient.getQueriesData<LmsProgress>(progressFilter);

      if (previousDetail) {
        queryClient.setQueryData<LmsLearningDetail>(detailKey, {
          ...previousDetail,
          activityForm: {
            ...previousDetail.activityForm,
            date: payload.inDate,
            content: payload.trContent,
            impression: payload.impression,
          },
        });
      }
      const status = guessProgressStatus(payload);
      queryClient.setQueriesData<LmsProgress>(progressFilter, (old) =>
        old
          ? {
              ...old,
              progress: old.progress.map((item) => (item.week === Number(payload.week) ? { ...item, status } : item)),
            }
          : old,
      );

      return { detailKey, previousDetail, previousProgress };
    },
    onError: (_error, _payload, context) => {
      if (!context) return;
      queryClient.setQueryData(context.detailKey, context.previousDetail);
      context.previousProgress.forEach(([queryKey, data]) => queryClient.setQueryData(queryKey, data));
    },
    // 재조회가 끝날 때까지 pending을 유지해서, 새 fileGroupNo를 받기 전에 다시 저장되지 않게 해요.
    onSettled: (_data, _error, payload) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: lmsQueryKey.learningDetail(payload.lmsId, payload.week) }),
        queryClient.invalidateQueries({ queryKey: [QUERY_KEY.LMS_MAIN] }),
        queryClient.invalidateQueries({ queryKey: [QUERY_KEY.LMS_PROGRESS] }),
      ]),
  });
};

// ====================  LMS 파일 삭제====================
// Common/FileDeleteNew
// payload: fno=fileId
const lmsFileDelete = async (fileId: number | string) => {
  try {
    if (getMockMode()) {
      return;
    }
    await api.post<void>(`Common/FileDeleteNew`, null, {
      params: {
        fno: fileId,
      },
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });
  } catch (error) {
    throw new Error("파일 삭제에 실패했습니다.");
  }
};
export const useLmsFileDelete = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (fileId: number | string) => lmsFileDelete(fileId),
    onMutate: async (fileId) => {
      const detailFilter: QueryFilters = { queryKey: [QUERY_KEY.LMS_LEARNING_DETAIL] };
      await queryClient.cancelQueries(detailFilter);

      const previousDetails = queryClient.getQueriesData<LmsLearningDetail>(detailFilter);
      queryClient.setQueriesData<LmsLearningDetail>(detailFilter, (old) =>
        old && old.file.fileId === String(fileId) ? { ...old, file: { link: "", label: "", fileId: "" } } : old,
      );

      return { previousDetails };
    },
    onError: (_error, _fileId, context) => {
      context?.previousDetails.forEach(([queryKey, data]) => queryClient.setQueryData(queryKey, data));
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: [QUERY_KEY.LMS_LEARNING_DETAIL] }),
  });
};

// ====================  LMS 최종결과물(프로젝트결과물) 조회 ====================
export interface FinalResultPayload {
  lmsId: number | string;
}
const getFinalResult = async (payload: FinalResultPayload): Promise<LmsFinalResult> => {
  try {
    if (getMockMode()) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return lmsFinalResultMock as LmsFinalResult;
    }
    const response = await api.get<string>(`LMS/LectureRoom/CourseProgressReportStudent/${payload.lmsId}`);
    const data = parseHtml(response.data, LMS_FINAL_RESULT_SCHEMA);
    devLog("LMS Final Result Data Fetched:", data);
    return data;
  } catch (error) {
    throw new Error("최종결과물 정보를 불러오는데 실패했습니다.");
  }
};
export const useFetchLmsFinalResult = makeQueryApi((payload: FinalResultPayload, enable: boolean = true) => getFinalResult(payload), {
  queryKey: (payload) => lmsQueryKey.finalResult(payload.lmsId),
  config: (_, enable) => ({
    enabled: enable,
  }),
});

// ====================  LMS 최종결과물 저장 ====================
interface FinalResultSaveGroup {
  /** 조회한 그룹 상태를 그대로 넘겨요. */
  group: FinalResultFileGroup;
  /** 새로 올릴 파일. 없으면 이 그룹은 그대로 둬요. */
  file?: File | null;
}
interface FinalResultSavePayload {
  lmsId: number | string;
  week: number | string;
  studyInningNo: number | string;
  attachment: FinalResultSaveGroup;
  report: FinalResultSaveGroup;
  /** 업로드 진행률(0~100)을 받아요. */
  onProgress?: (percent: number) => void;
}
const appendFinalResultGroup = (formData: FormData, fieldName: FinalResultFieldName, { group, file }: FinalResultSaveGroup) => {
  formData.append(fieldName, group.fileGroupNo);
  if (file) {
    formData.append(fieldName, file);
    return;
  }
  // 올린 파일이 없는 그룹은 원래 페이지에 파일 입력이 있어서, 브라우저가 빈 파일 파트를 함께 보내요. 같은 모양으로 맞춰요.
  if (!group.file) {
    formData.append(fieldName, new Blob([], { type: "application/octet-stream" }), "");
  }
};
const finalResultSave = async (payload: FinalResultSavePayload) => {
  if (getMockMode()) {
    return;
  }
  const formData = new FormData();
  appendFinalResultGroup(formData, "fileGroupAttatch", payload.attachment);
  appendFinalResultGroup(formData, "fileGroupReport", payload.report);
  formData.append("studyInningNo", payload.studyInningNo.toString());

  let html: string;
  try {
    const response = await api.post<string>(`LMS/LectureRoom/CourseProgressReportStudent/${payload.lmsId}?Week=${payload.week}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      // 큰 파일은 기본 타임아웃(20초) 안에 올라가지 않아요.
      timeout: 0,
      onUploadProgress: (event) => {
        if (event.total) payload.onProgress?.(Math.round((event.loaded / event.total) * 100));
      },
    });
    html = response.data;
  } catch (error) {
    throw new Error("최종결과물 저장에 실패했습니다.");
  }
  // 서버는 실패해도 200으로 페이지를 돌려주고, 사유를 #errorMsg에 담아요.
  const errorMessage =
    typeof html === "string" ? new DOMParser().parseFromString(html, "text/html").querySelector("#errorMsg")?.getAttribute("value") : "";
  if (errorMessage) {
    throw new Error(errorMessage);
  }
};
export const useLmsFinalResultSave = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: FinalResultSavePayload) => finalResultSave(payload),
    // 재조회가 끝날 때까지 pending을 유지해서, 새 fileGroupNo를 받기 전에 다시 저장되지 않게 해요.
    onSettled: (_data, _error, payload) => queryClient.invalidateQueries({ queryKey: lmsQueryKey.finalResult(payload.lmsId) }),
  });
};

// ====================  LMS 최종결과물 파일 삭제 ====================
export const useLmsFinalResultFileDelete = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (fileId: number | string) => lmsFileDelete(fileId),
    onMutate: async (fileId) => {
      const filter: QueryFilters = { queryKey: [QUERY_KEY.LMS_FINAL_RESULT] };
      await queryClient.cancelQueries(filter);

      const previous = queryClient.getQueriesData<LmsFinalResult>(filter);
      const removeFile = (group: FinalResultFileGroup): FinalResultFileGroup =>
        group.file?.fileId === String(fileId) ? { ...group, file: null } : group;
      queryClient.setQueriesData<LmsFinalResult>(filter, (old) =>
        old ? { ...old, attachment: removeFile(old.attachment), report: removeFile(old.report) } : old,
      );

      return { previous };
    },
    onError: (_error, _fileId, context) => {
      context?.previous.forEach(([queryKey, data]) => queryClient.setQueryData(queryKey, data));
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: [QUERY_KEY.LMS_FINAL_RESULT] }),
  });
};

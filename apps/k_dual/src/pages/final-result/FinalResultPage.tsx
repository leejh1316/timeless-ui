import { useFetchLmsFinalResult, useLmsFinalResultFileDelete, useLmsFinalResultSave } from "@src/api/endpoints/lms";
import { Button } from "@src/components/base/Button";
import { Card } from "@src/components/base/Card";
import { Skeleton } from "@src/components/base/Skeleton";
import { Page } from "@src/components/layout/Page";
import { useToastStore } from "@src/store/useToastStore";
import { ArrowLeft, FolderUp } from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import FileSlot from "./components/section/FileSlot";

// 원래 페이지가 허용하는 확장자예요. 그 밖의 파일은 서버가 받지 않아요.
const ALLOWED_EXTENSIONS = ["XLSX", "XLS", "HWP", "PDF", "ZIP", "JPG", "GIF", "PNG", "TXT", "PPTX", "PPT", "DOC", "DOCX", "PSD", "MP4"];
const isAllowedFile = (file: File) => ALLOWED_EXTENSIONS.includes(file.name.split(".").pop()?.toUpperCase() ?? "");

type SlotKey = "attachment" | "report";
const SLOTS: { key: SlotKey; label: string }[] = [
  { key: "attachment", label: "결과물" },
  { key: "report", label: "보고서" },
];

const FinalResultPage = () => {
  const navigate = useNavigate();
  const params = useParams<{ id: string }>();
  const lmsId = params.id!;
  const addToast = useToastStore((state) => state.addToast);

  const { data, isError } = useFetchLmsFinalResult({ lmsId });
  const { mutateAsync: save, isPending: isSaving } = useLmsFinalResultSave();
  const { mutateAsync: deleteFile, isPending: isDeleting } = useLmsFinalResultFileDelete();

  const [selectedFiles, setSelectedFiles] = useState<Record<SlotKey, File | null>>({ attachment: null, report: null });
  const [uploadPercent, setUploadPercent] = useState(0);

  const isBusy = isSaving || isDeleting;
  const hasEvaluationWeek = !!data && data.week !== 0;
  const hasSelectedFile = !!selectedFiles.attachment || !!selectedFiles.report;

  const handleSelect = (key: SlotKey, file: File | null) => {
    if (file && !isAllowedFile(file)) {
      addToast({
        status: "error",
        title: "올릴 수 없는 파일이에요",
        description: `${ALLOWED_EXTENSIONS.join(", ").toLowerCase()} 파일만 올릴 수 있어요.`,
      });
      return;
    }
    setSelectedFiles((prev) => ({ ...prev, [key]: file }));
  };

  const handleSave = async () => {
    if (!data || !hasSelectedFile) return;
    setUploadPercent(0);
    try {
      await save({
        lmsId,
        week: data.week,
        studyInningNo: data.studyInningNo,
        attachment: { group: data.attachment, file: selectedFiles.attachment },
        report: { group: data.report, file: selectedFiles.report },
        onProgress: setUploadPercent,
      });
      setSelectedFiles({ attachment: null, report: null });
      addToast({ status: "success", title: "저장 완료", description: "최종결과물을 저장했어요." });
    } catch (error) {
      addToast({
        status: "error",
        title: "저장 실패",
        description: error instanceof Error ? error.message : "최종결과물을 저장하지 못했어요.",
      });
    }
  };

  const handleDelete = (fileId: string) => {
    // 파일 행은 캐시에서 바로 사라지므로, 응답을 기다리지 않고 다이얼로그를 닫아요.
    deleteFile(fileId)
      .then(() => addToast({ status: "success", title: "파일 삭제", description: "파일을 삭제했어요." }))
      .catch(() => addToast({ status: "error", title: "파일 삭제 실패", description: "파일을 삭제하지 못했어요." }));
  };

  return (
    <>
      <title>최종결과물 - {data?.courseName ?? "K-dual"}</title>
      <Page.Root className="mt-6 space-y-4 md:mt-10 md:space-y-6">
        <Page.Section>
          <Page.Content className="flex min-w-0 items-center">
            <Button
              aria-label="학습일지로 돌아가기"
              onClick={() => navigate(`/learning-log/${lmsId}`, { viewTransition: true })}
              color="none"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-gray-800"
            >
              <ArrowLeft size={20} />
            </Button>
            <div className="ml-3 min-w-0">
              <h2 className="text-xl font-bold md:text-2xl">최종결과물 제출</h2>
              <div className="truncate text-sm text-gray-500">{data ? data.courseName : <Skeleton className="mt-1 h-4 w-40 rounded-md" />}</div>
            </div>
          </Page.Content>
        </Page.Section>
        <Page.Section>
          <Page.Content className="flex flex-col gap-6 md:grid md:grid-cols-[7fr_3fr] md:gap-x-6">
            <Card.Root className="w-full min-w-0 p-5 md:p-6">
              <Card.Header>
                <Card.Title className="flex items-center">
                  <FolderUp size={18} className="text-primary-600 mr-2" />
                  프로젝트결과물
                </Card.Title>
              </Card.Header>

              {isError && <p className="py-10 text-center text-sm text-gray-500">최종결과물 정보를 불러오지 못했어요. 잠시 후 다시 시도해주세요.</p>}

              {!data && !isError && (
                <div className="flex flex-col gap-6">
                  <Skeleton className="h-24 w-full rounded-xl" />
                  <Skeleton className="h-24 w-full rounded-xl" />
                </div>
              )}

              {data && !hasEvaluationWeek && (
                <p className="py-10 text-center text-sm text-gray-500">이 과목에는 최종결과물을 평가하는 주차가 없어요.</p>
              )}

              {data && hasEvaluationWeek && (
                <div className="flex flex-col gap-6">
                  {SLOTS.map(({ key, label }) => (
                    <FileSlot
                      key={key}
                      label={label}
                      group={data[key]}
                      selectedFile={selectedFiles[key]}
                      onSelect={(file) => handleSelect(key, file)}
                      onDelete={handleDelete}
                      disabled={isBusy}
                      canUpload={data.canSave}
                    />
                  ))}
                  {data.canSave && (
                    <div className="flex items-center justify-end gap-3">
                      {isSaving && uploadPercent > 0 && <span className="text-sm text-gray-500">{uploadPercent}% 올리는 중</span>}
                      <Button
                        disabled={!hasSelectedFile || isDeleting}
                        loading={isSaving}
                        onClick={handleSave}
                        className="bg-primary-600 hover:bg-primary-700 w-full rounded-lg px-4 py-3 text-sm font-medium text-white data-[disabled=true]:opacity-50 md:w-auto md:py-2"
                      >
                        저장
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </Card.Root>

            <Card.Root className="h-fit w-full min-w-0 p-5 md:p-6">
              <Card.Header>
                <Card.Title>제출 안내</Card.Title>
              </Card.Header>
              <ul className="list-disc space-y-2 pl-4 text-sm leading-relaxed text-gray-600">
                <li>결과물과 보고서는 파일을 하나씩 올릴 수 있어요. 여러 파일은 zip으로 묶어주세요.</li>
                <li>파일을 고른 뒤 저장을 눌러야 제출돼요.</li>
                <li>파일을 바꾸려면 올린 파일을 삭제한 다음 다시 올려주세요.</li>
                <li className="break-all">올릴 수 있는 형식: {ALLOWED_EXTENSIONS.join(", ").toLowerCase()}</li>
              </ul>
            </Card.Root>
          </Page.Content>
        </Page.Section>
      </Page.Root>
    </>
  );
};

export default FinalResultPage;

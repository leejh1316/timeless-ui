import { useFetchLmsFinalResult, useLmsFinalResultFileDelete, useLmsFinalResultSave } from "@src/api/endpoints/lms";
import { Button } from "@src/components/base/Button";
import { Card } from "@src/components/base/Card";
import { Skeleton } from "@src/components/base/Skeleton";
import BottomBar from "@src/components/layout/BottomBar";
import { Page } from "@src/components/layout/Page";
import { useToastStore } from "@src/store/useToastStore";
import { useState } from "react";
import { useParams } from "react-router";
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
        title: "이 형식의 파일은 올릴 수 없어요",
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
      addToast({ status: "success", title: "최종결과물을 저장했어요" });
    } catch (error) {
      addToast({
        status: "error",
        title: "최종결과물을 저장하지 못했어요",
        description: error instanceof Error ? error.message : "잠시 후 다시 시도해주세요.",
      });
    }
  };

  const handleDelete = (fileId: string) => {
    // 파일 행은 캐시에서 바로 사라지므로, 응답을 기다리지 않고 다이얼로그를 닫아요.
    deleteFile(fileId)
      .then(() => addToast({ status: "success", title: "파일을 삭제했어요" }))
      .catch(() => addToast({ status: "error", title: "파일을 삭제하지 못했어요", description: "잠시 후 다시 시도해주세요." }));
  };

  const canSave = !!data && hasEvaluationWeek && data.canSave;
  const saveButton = (className?: string) => (
    <Button variant="primary" size="lg" disabled={!hasSelectedFile || isDeleting} loading={isSaving} onClick={handleSave} className={className}>
      저장
    </Button>
  );

  return (
    <>
      <title>{`최종결과물 - ${data?.courseName ?? "K-dual"}`}</title>
      <Page.Root>
        <Page.Header
          title="최종결과물 제출"
          description={data ? data.courseName : <Skeleton className="h-5 w-40" />}
          backTo={`/learning-log/${lmsId}`}
        />
        <Page.Grid>
          <Page.Section title="프로젝트 결과물" className="mt-4! min-w-0 md:mt-8!">
            <Card.Root className="p-5 md:p-6">
              {isError && <p className="text-body-2 py-10 text-center text-text-sub">최종결과물 정보를 불러오지 못했어요. 잠시 후 다시 시도해주세요.</p>}

              {!data && !isError && (
                <div className="flex flex-col gap-7">
                  <Skeleton className="h-28 w-full rounded-lg" />
                  <Skeleton className="h-28 w-full rounded-lg" />
                </div>
              )}

              {data && !hasEvaluationWeek && (
                <p className="text-body-2 py-10 text-center text-text-sub">이 과목에는 최종결과물을 평가하는 주차가 없어요.</p>
              )}

              {data && hasEvaluationWeek && (
                <div className="flex flex-col gap-7">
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
                  {isSaving && uploadPercent > 0 && (
                    <div className="flex items-center gap-3" role="status">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-bg-regular">
                        <div
                          className="ease-spring-soft h-full rounded-full bg-control-main transition-[width] duration-500"
                          style={{ width: `${uploadPercent}%` }}
                        />
                      </div>
                      <span className="text-body-3 shrink-0 text-text-sub tabular-nums">{uploadPercent}% 올리는 중</span>
                    </div>
                  )}
                  {data.canSave && <div className="hidden justify-end md:flex">{saveButton("min-w-[120px]")}</div>}
                </div>
              )}
            </Card.Root>
          </Page.Section>

          <Page.Section title="제출 안내" className="min-w-0 md:mt-8!">
            <ul className="text-body-2 list-disc space-y-2 rounded-xl bg-bg-regular py-5 pr-5 pl-9 break-keep text-text-sub">
              <li>결과물과 보고서는 파일을 하나씩 올릴 수 있어요. 여러 파일은 zip으로 묶어주세요.</li>
              <li>파일을 고른 뒤 저장을 눌러야 제출돼요.</li>
              <li>파일을 바꾸려면 올린 파일을 삭제한 다음 다시 올려주세요.</li>
              <li className="break-all">올릴 수 있는 형식: {ALLOWED_EXTENSIONS.join(", ").toLowerCase()}</li>
            </ul>
          </Page.Section>
        </Page.Grid>
      </Page.Root>
      {canSave && <BottomBar>{saveButton("flex-1")}</BottomBar>}
    </>
  );
};

export default FinalResultPage;

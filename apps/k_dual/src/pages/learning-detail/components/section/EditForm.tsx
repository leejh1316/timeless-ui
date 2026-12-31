import { useLmsFileDelete, useLmsSave } from "@src/api/endpoints/lms";
import { LmsLearningDetail } from "@src/api/schema/lms/lms-detail";
import { Button } from "@src/components/base/Button";
import { Card } from "@src/components/base/Card";
import { ConfirmDialog } from "@src/components/base/ConfirmDialog";
import { FileRow } from "@src/components/base/FileRow";
import { Skeleton } from "@src/components/base/Skeleton";
import BottomBar from "@src/components/layout/BottomBar";
import { Page } from "@src/components/layout/Page";
import { useToastStore } from "@src/store/useToastStore";
import { Textarea } from "@timeless-ui/react";
import clsx from "clsx";
import { format, isValid } from "date-fns";
import { ko } from "date-fns/locale";
import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import DatePickerInput from "../input/DatePickerInput";
import FileUploadArea from "../input/FileUploadArea";

interface EditFormProps {
  /** 아직 불러오는 중이면 undefined예요. 폼은 먼저 그려두고, 도착하면 내용을 채워요. */
  detail?: LmsLearningDetail;
}

const FORM_ID = "learning-detail-form";

const textareaStyle = clsx(
  "w-full resize-none rounded-md border border-control-line bg-control-white px-4 py-3 text-[14px] leading-[1.6] text-text-main outline-none",
  "transition-[border-color,box-shadow] duration-200 placeholder:text-text-disabled hover:border-icon-disabled",
  "focus:border-control-main focus:shadow-[0_0_0_1px_var(--color-control-main)]",
  "disabled:bg-control-disabled disabled:text-text-sub disabled:hover:border-control-line",
);

// week -> inningId
const EditForm = ({ detail }: EditFormProps) => {
  const addToast = useToastStore((state) => state.addToast);
  const params = useParams<{ id: string; week: string }>();
  const [fileState, setFileState] = useState<File | null>(null);
  const activityFormData = detail?.activityForm;
  const [formState, setFormState] = useState({
    date: activityFormData?.date || "",
    content: activityFormData?.content || "",
    impression: activityFormData?.impression || "",
  });
  // 캐시에 데이터가 있던 경우에는 처음부터 채워진 상태로 시작해요.
  const [isFilled, setIsFilled] = useState(!!activityFormData);

  // 마운트 뒤에 도착한 데이터는 한 번만 폼에 채워요. 이후의 재조회로 입력 중인 내용을 덮어쓰지 않아요.
  useEffect(() => {
    if (!activityFormData || isFilled) return;
    setFormState({
      date: activityFormData.date || "",
      content: activityFormData.content || "",
      impression: activityFormData.impression || "",
    });
    setIsFilled(true);
  }, [activityFormData, isFilled]);

  const { mutateAsync: deleteFile, isPending: isDeleting } = useLmsFileDelete();
  const { mutateAsync: save, isPending: isSaving } = useLmsSave();

  const file = detail?.file;
  const fileGroupNo = detail?.fileGroupNo;
  const hasTask = !!activityFormData && activityFormData.feedback.length !== 0;
  const hasUploadedFile = fileGroupNo && fileGroupNo !== "0";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!detail || !isFilled) return;
    try {
      await save({
        "courseInningsInfo.InningNo": params.week!,
        inDate: formState.date || format(new Date(), "yyyy-MM-dd"),
        trContent: formState.content,
        impression: formState.impression,
        fileGroupNo: detail.fileGroupNo,
        fileData: fileState,
        studyInningNo: detail.studyInningNo,
        lmsId: params.id!,
        week: params.week!,
      });
      addToast({ status: "success", title: "학습활동서를 저장했어요" });
      setFileState(null);
    } catch (error) {
      addToast({ status: "error", title: "학습활동서를 저장하지 못했어요", description: "잠시 후 다시 시도해주세요." });
    }
  };

  const handleDeleteFile = (fileId: string) => {
    // 파일 행은 캐시에서 바로 사라지므로, 응답을 기다리지 않고 다이얼로그를 닫아요.
    deleteFile(fileId)
      .then(() => addToast({ status: "success", title: "파일을 삭제했어요" }))
      .catch(() => addToast({ status: "error", title: "파일을 삭제하지 못했어요", description: "잠시 후 다시 시도해주세요." }));
  };

  const isLoading = isSaving || isDeleting;
  const isApproved = detail?.status === "APPROVED";
  const isFieldDisabled = !isFilled || isApproved;
  // 데이터가 도착한 직후의 렌더에서는 아직 날짜가 비어 있어요. 서버가 날짜를 주지 않은 경우에는 오늘 날짜로 보여줘요.
  const parsedDate = new Date(formState.date);
  const hasValidDate = isValid(parsedDate);
  const selectedDate = hasValidDate ? parsedDate : new Date();
  const fieldPlaceholder = (placeholder: string) => (detail ? placeholder : "불러오고 있어요");

  const saveButton = (className?: string) => (
    <Button type="submit" form={FORM_ID} variant="primary" size="lg" disabled={!isFilled} loading={isSaving} className={className}>
      저장
    </Button>
  );

  return (
    <Page.Section title="활동 내용">
      <Card.Root className="p-5 md:p-6">
        <form id={FORM_ID} className="flex flex-col gap-7" onSubmit={handleSubmit}>
          {isApproved && (
            <p className="text-body-3 animate-pop rounded-md bg-brand-subtle px-4 py-3 text-text-main">승인받은 학습활동서예요. 내용은 볼 수만 있어요.</p>
          )}
          <div>
            <div className="text-body-2 mb-3 font-medium text-text-main">훈련 일자</div>
            {hasValidDate || isFilled ? (
              <DatePickerInput
                disabled={isApproved}
                value={selectedDate}
                defaultDisplayDate={selectedDate}
                onValueChange={(date) => {
                  setFormState((prev) => ({
                    ...prev,
                    date: format(date, "yyyy-MM-dd", { locale: ko }),
                  }));
                }}
              />
            ) : (
              <Skeleton className="h-12 w-full max-w-[220px]" />
            )}
          </div>

          <Textarea.Root
            value={formState.content}
            onValueChange={(value) => {
              setFormState((prev) => ({ ...prev, content: value }));
            }}
          >
            <div className="mb-3 flex items-baseline justify-between">
              <Textarea.Label className="text-body-2 font-medium text-text-main">활동 내용</Textarea.Label>
              <div className="text-caption-2 text-text-info tabular-nums">
                <Textarea.Count /> / 800
              </div>
            </div>
            <Textarea.Field
              disabled={isFieldDisabled}
              maxLength={800}
              className={clsx(textareaStyle, "min-h-[300px] md:min-h-[420px]", !detail && "animate-pulse")}
              placeholder={fieldPlaceholder("이번 주에 한 활동을 적어주세요")}
            />
          </Textarea.Root>

          <Textarea.Root
            value={formState.impression}
            onValueChange={(value) => {
              setFormState((prev) => ({ ...prev, impression: value }));
            }}
          >
            <div className="mb-3 flex items-baseline justify-between">
              <Textarea.Label className="text-body-2 font-medium text-text-main">소감</Textarea.Label>
              <div className="text-caption-2 text-text-info tabular-nums">
                <Textarea.Count /> / 200
              </div>
            </div>
            <Textarea.Field
              disabled={isFieldDisabled}
              maxLength={200}
              className={clsx(textareaStyle, "min-h-[130px]", !detail && "animate-pulse")}
              placeholder={fieldPlaceholder("활동하면서 느낀 점을 적어주세요")}
            />
          </Textarea.Root>

          {hasTask && !hasUploadedFile && !fileState && <FileUploadArea onFileSelect={(file) => setFileState(file)} />}

          {file?.link && (
            <div>
              <div className="text-body-2 mb-3 font-medium text-text-main">과제 및 첨부파일</div>
              <div className="flex gap-2">
                <FileRow
                  name={file.label}
                  actionLabel="다운로드"
                  disabled={isLoading}
                  onClick={() => {
                    window.location.href = `/kdual/${file.link}`;
                  }}
                />
                {!isApproved && (
                  <ConfirmDialog
                    title="파일을 삭제할까요?"
                    description={
                      <>
                        <span className="font-medium break-all text-text-main">{file.label}</span> 파일을 삭제해요. 삭제한 파일은 되돌릴 수 없어요.
                      </>
                    }
                    confirmLabel="삭제"
                    destructive
                    onConfirm={() => handleDeleteFile(file.fileId)}
                    trigger={
                      <Button variant="danger" size="lg" aria-label="파일 삭제" className="w-12 min-w-0! shrink-0 px-0!" disabled={isLoading} loading={isDeleting}>
                        <Trash2 size={20} strokeWidth={1.5} />
                      </Button>
                    }
                  />
                )}
              </div>
            </div>
          )}

          {fileState && (
            <div>
              <div className="text-body-2 mb-3 font-medium text-text-main">과제 및 첨부파일</div>
              <FileRow name={fileState.name} actionLabel="선택 취소" actionColor="danger" onClick={() => setFileState(null)} />
            </div>
          )}

          {!isApproved && <div className="hidden justify-end md:flex">{saveButton("min-w-[120px]")}</div>}
        </form>
      </Card.Root>
      {!isApproved && <BottomBar>{saveButton("flex-1")}</BottomBar>}
    </Page.Section>
  );
};

export default EditForm;

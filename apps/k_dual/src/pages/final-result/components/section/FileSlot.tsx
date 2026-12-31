import { FinalResultFileGroup } from "@src/api/schema/lms/lms-final-result";
import { Button } from "@src/components/base/Button";
import { ConfirmDialog } from "@src/components/base/ConfirmDialog";
import { FileRow } from "@src/components/base/FileRow";
import FileUploadArea from "@src/pages/learning-detail/components/input/FileUploadArea";
import { Trash2 } from "lucide-react";

interface FileSlotProps {
  label: string;
  group: FinalResultFileGroup;
  /** 올리려고 고른 파일. 아직 저장 전이에요. */
  selectedFile: File | null;
  onSelect: (file: File | null) => void;
  onDelete: (fileId: string) => void;
  /** 저장하거나 삭제하는 동안 true로 넘겨요. */
  disabled?: boolean;
  /** false면 새 파일을 고를 수 없어요. */
  canUpload: boolean;
}

const SlotLabel = ({ children }: { children: React.ReactNode }) => <div className="text-body-2 mb-3 font-medium text-text-main">{children}</div>;

const FileSlot = ({ label, group, selectedFile, onSelect, onDelete, disabled, canUpload }: FileSlotProps) => {
  const file = group.file;

  if (file) {
    return (
      <div>
        <SlotLabel>{label}</SlotLabel>
        <div className="flex gap-2">
          <FileRow
            name={file.label}
            actionLabel="다운로드"
            disabled={disabled}
            onClick={() => {
              window.location.href = `${__API_BASE_URL__}${file.link}`;
            }}
          />
          {file.canDelete && (
            <ConfirmDialog
              title="파일을 삭제할까요?"
              description={
                <>
                  <span className="font-medium break-all text-text-main">{file.label}</span> 파일을 삭제해요. 삭제한 파일은 되돌릴 수 없어요.
                </>
              }
              confirmLabel="삭제"
              destructive
              onConfirm={() => onDelete(file.fileId)}
              trigger={
                <Button variant="danger" size="lg" aria-label={`${label} 삭제`} className="w-12 min-w-0! shrink-0 px-0!" disabled={disabled}>
                  <Trash2 size={20} strokeWidth={1.5} />
                </Button>
              }
            />
          )}
        </div>
      </div>
    );
  }

  if (selectedFile) {
    return (
      <div>
        <SlotLabel>{label}</SlotLabel>
        <FileRow name={selectedFile.name} actionLabel="선택 취소" actionColor="danger" disabled={disabled} onClick={() => onSelect(null)} />
      </div>
    );
  }

  if (!canUpload) {
    return (
      <div>
        <SlotLabel>{label}</SlotLabel>
        <p className="text-body-2 flex h-12 items-center rounded-md bg-control-bg px-4 text-text-sub">아직 올린 파일이 없어요.</p>
      </div>
    );
  }

  return <FileUploadArea label={label} onFileSelect={onSelect} />;
};

export default FileSlot;

import { FinalResultFileGroup } from "@src/api/schema/lms/lms-final-result";
import { Button } from "@src/components/base/Button";
import { Card } from "@src/components/base/Card";
import { Label } from "@src/components/base/Label";
import FileUploadArea from "@src/pages/learning-detail/components/input/FileUploadArea";
import { AlertDialog } from "@timeless-ui/react";
import { FileArchive, Trash2 } from "lucide-react";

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

const FileSlot = ({ label, group, selectedFile, onSelect, onDelete, disabled, canUpload }: FileSlotProps) => {
  const file = group.file;

  if (file) {
    return (
      <div>
        <div className="mb-2 block text-sm font-semibold text-gray-500">{label}</div>
        <div className="flex gap-x-2">
          <Button
            disabled={disabled}
            className="w-full grow overflow-hidden rounded-lg bg-gray-50 hover:bg-gray-100"
            onClick={() => {
              window.location.href = `${__API_BASE_URL__}${file.link}`;
            }}
          >
            <div className="flex items-center justify-between gap-2 px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-gray-900">
                <FileArchive className="shrink-0 text-gray-500" size={16} />
                <span className="truncate">{file.label}</span>
              </div>
              <Label color="primary">다운로드</Label>
            </div>
          </Button>
          {file.canDelete && (
            <AlertDialog.Root>
              <AlertDialog.Trigger asChild>
                <Button
                  aria-label={`${label} 삭제`}
                  className="bg-danger-50! hover:bg-danger-100! text-danger-600! flex w-12 min-w-0 shrink-0 items-center justify-center rounded-lg px-3"
                  disabled={disabled}
                  color="danger"
                >
                  <Trash2 size={16} />
                </Button>
              </AlertDialog.Trigger>
              <AlertDialog.Portal>
                <AlertDialog.Overlay className="inset-0 z-[1000] bg-black/50 transition-opacity data-[status=close]:opacity-0 data-[status=open]:opacity-100" />
                <AlertDialog.Content className="fixed top-1/2 left-1/2 -translate-1/2">
                  <Card.Root className="w-screen max-w-xs p-6 md:max-w-md">
                    <Card.Header>
                      <Card.Title>파일 삭제</Card.Title>
                    </Card.Header>
                    <div className="mb-4 text-gray-800">
                      <span className="bg-danger-100 text-danger-500 mr-1 rounded-md px-1 py-1 font-medium break-all">{file.label}</span>
                      파일을 삭제할까요?
                    </div>
                    <div className="flex justify-end gap-2">
                      <AlertDialog.Cancel asChild>
                        <Button className="rounded-lg px-4 py-2 text-sm font-medium hover:bg-gray-100">취소</Button>
                      </AlertDialog.Cancel>
                      <AlertDialog.Action asChild>
                        <Button
                          className="bg-danger-100 hover:bg-danger-200 text-danger-600 rounded-lg px-4 py-2 text-sm font-medium"
                          onClick={() => onDelete(file.fileId)}
                        >
                          삭제
                        </Button>
                      </AlertDialog.Action>
                    </div>
                  </Card.Root>
                </AlertDialog.Content>
              </AlertDialog.Portal>
            </AlertDialog.Root>
          )}
        </div>
      </div>
    );
  }

  if (selectedFile) {
    return (
      <div>
        <div className="mb-2 block text-sm font-semibold text-gray-500">{label}</div>
        <Button disabled={disabled} className="w-full rounded-lg bg-gray-50 hover:bg-gray-100" onClick={() => onSelect(null)}>
          <div className="flex items-center justify-between gap-2 px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-gray-900">
              <FileArchive className="shrink-0 text-gray-500" size={16} />
              <span className="truncate">{selectedFile.name}</span>
            </div>
            <Label color="danger">선택 취소</Label>
          </div>
        </Button>
      </div>
    );
  }

  if (!canUpload) {
    return (
      <div>
        <div className="mb-2 block text-sm font-semibold text-gray-500">{label}</div>
        <p className="rounded-lg bg-gray-50 px-4 py-3 text-sm text-gray-500">올린 파일이 없어요.</p>
      </div>
    );
  }

  return <FileUploadArea label={label} onFileSelect={onSelect} />;
};

export default FileSlot;

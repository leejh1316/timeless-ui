import clsx from "clsx";
import { CloudUpload } from "lucide-react";
import { useRef, useState } from "react";

interface FileUploadAreaProps {
  onFileSelect: (file: File) => void;
  /** @defaultValue "과제 및 첨부파일" */
  label?: string;
}

const FileUploadArea = ({ onFileSelect, label = "과제 및 첨부파일" }: FileUploadAreaProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
    // 같은 파일을 다시 골라도 change 이벤트가 나도록 값을 비워요.
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div>
      <div className="text-body-2 mb-3 font-medium text-text-main">{label}</div>
      <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
      <button
        type="button"
        className={clsx(
          "pressable group flex w-full cursor-pointer flex-col items-center rounded-lg border border-dashed px-5 py-6 text-center [--press-scale:0.98]",
          isDragging ? "scale-[1.02] border-control-main bg-brand-subtle" : "border-icon-xsmall bg-bg-light hover:border-control-main hover:bg-brand-subtle",
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <CloudUpload
          size={24}
          strokeWidth={1.5}
          className={clsx("ease-spring transition-transform duration-500 group-hover:-translate-y-1", isDragging ? "-translate-y-1 text-icon-brand" : "text-icon-info")}
        />
        <span className="text-body-2 mt-2 text-text-sub">파일을 끌어다 놓거나 눌러서 골라주세요</span>
        <span className="mt-3 inline-flex h-8 items-center rounded-md border border-control-line bg-control-white px-3 text-[13px] font-medium text-control-black">
          파일 찾기
        </span>
      </button>
    </div>
  );
};

export default FileUploadArea;

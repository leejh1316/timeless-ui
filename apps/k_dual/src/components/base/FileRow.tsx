import clsx from "clsx";
import { FileArchive } from "lucide-react";
import { Button } from "./Button";
import { Label, LabelColor } from "./Label";

interface FileRowProps {
  name: string;
  /** 오른쪽 뱃지에 넣는 문구. 눌렀을 때 일어나는 일을 적어요. 예: "다운로드", "선택 취소" */
  actionLabel: string;
  /** @defaultValue "primary" */
  actionColor?: LabelColor;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}

/** 파일 하나를 보여주는 행. 행 전체가 버튼이에요. */
const FileRow = ({ name, actionLabel, actionColor = "primary", onClick, disabled, className }: FileRowProps) => (
  <Button
    disabled={disabled}
    onClick={onClick}
    className={clsx(
      "animate-pop flex h-12 w-full min-w-0 items-center gap-2 rounded-md bg-control-bg px-4 text-left [--press-scale:0.98] hover:bg-control-bg-hover",
      className,
    )}
  >
    <FileArchive className="shrink-0 text-icon-sub" size={20} strokeWidth={1.5} />
    <span className="min-w-0 flex-1 truncate text-[14px] font-medium text-text-main">{name}</span>
    <Label color={actionColor}>{actionLabel}</Label>
  </Button>
);

export { FileRow };

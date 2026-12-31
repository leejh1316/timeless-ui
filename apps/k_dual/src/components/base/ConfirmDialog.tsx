import { AlertDialog } from "@timeless-ui/react";
import { Button } from "./Button";

interface ConfirmDialogProps {
  /** 얼럿을 여는 요소. 버튼 하나를 넘겨요. */
  trigger: React.ReactNode;
  title: string;
  description: React.ReactNode;
  /** 오른쪽 주요 버튼의 문구. 왼쪽 버튼은 항상 "닫기"예요. */
  confirmLabel: string;
  /** 주요 버튼을 누르면 호출해요. 호출한 뒤 얼럿은 바로 닫혀요. */
  onConfirm: () => void;
  /**
   * true면 주요 버튼을 삭제 색으로 그려요.
   * @defaultValue false
   */
  destructive?: boolean;
}

/** 결정을 묻는 투 버튼 얼럿 팝업. 너비는 화면에서 좌우 32px씩 뺀 값이에요. */
const ConfirmDialog = ({ trigger, title, description, confirmLabel, onConfirm, destructive = false }: ConfirmDialogProps) => {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="z-40 bg-alpha-black-60 opacity-0 transition-opacity duration-200 data-[status=open]:opacity-100" />
        {/* AlertDialog가 인라인으로 넣는 scale, opacity 전환을 끄고 animate-dialog로 대신해요. */}
        <AlertDialog.Content className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center transform-none! opacity-100!">
          <div className="animate-dialog pointer-events-auto w-[calc(100vw-64px)] max-w-sm rounded-xl bg-bg-white p-5">
            <h2 className="text-[18px] leading-[1.4] font-semibold text-text-main">{title}</h2>
            <div className="mt-2 text-[14px] leading-[1.45] break-keep text-text-sub">{description}</div>
            <div className="mt-6 flex gap-2">
              <AlertDialog.Cancel asChild>
                <Button variant="secondary" size="lg" className="flex-1">
                  닫기
                </Button>
              </AlertDialog.Cancel>
              <AlertDialog.Action asChild>
                <Button variant={destructive ? "danger" : "primary"} size="lg" className="flex-1" onClick={onConfirm}>
                  {confirmLabel}
                </Button>
              </AlertDialog.Action>
            </div>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
};

export { ConfirmDialog };

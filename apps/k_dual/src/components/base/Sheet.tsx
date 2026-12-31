import { Modal } from "@timeless-ui/react";
import clsx from "clsx";
import { X } from "lucide-react";
import { Button } from "./Button";

interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  /** 팝업을 여는 요소. 버튼 하나를 넘겨요. */
  trigger: React.ReactNode;
  /** 타이틀 오른쪽, 닫기 버튼 왼쪽에 놓는 요소. 셀렉트 같은 필터를 넣어요. */
  headerExtra?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/**
 * 목록에서 하나를 고르는 팝업. 모바일에서는 바텀시트로 올라오고 PC에서는 화면 가운데 레이어 팝업으로 떠요.
 *
 * 결정을 묻는 확인 창에는 `ConfirmDialog`를 써요.
 */
const Sheet = ({ open, onOpenChange, title, trigger, headerExtra, children, className }: SheetProps) => {
  return (
    <Modal.Root open={open} onOpenChange={onOpenChange}>
      <Modal.Trigger asChild>{trigger}</Modal.Trigger>
      <Modal.Portal>
        <Modal.Overlay className="z-40 bg-alpha-black-60 opacity-0 transition-opacity duration-200 data-[status=open]:opacity-100" />
        {/* Modal이 인라인으로 넣는 scale, opacity 전환을 끄고 animate-sheet로 대신해요. */}
        <Modal.Content className="pointer-events-none fixed inset-0 z-50 flex items-end justify-center transform-none! opacity-100! md:items-center md:p-8">
          <div
            className={clsx(
              "animate-sheet pb-safe pointer-events-auto flex max-h-[85dvh] w-full flex-col rounded-t-2xl bg-bg-white md:max-w-lg md:rounded-xl",
              className,
            )}
          >
            <div className="flex h-14 shrink-0 items-center gap-3 pr-3 pl-5">
              <h2 className="min-w-0 flex-1 truncate text-[18px] leading-[1.4] font-medium text-text-main">{title}</h2>
              {headerExtra}
              <Modal.Close asChild>
                <Button aria-label="닫기" className="flex h-10 w-10 items-center justify-center rounded-full text-icon-main hover:bg-bg-light">
                  <X size={24} strokeWidth={1.5} />
                </Button>
              </Modal.Close>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto pb-3">{children}</div>
          </div>
        </Modal.Content>
      </Modal.Portal>
    </Modal.Root>
  );
};

export { Sheet };

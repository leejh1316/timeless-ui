import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { useEffect } from "react";
import { ToastMessage, ToastStatus, useToastStore } from "../../store/useToastStore";
import { Toast } from "./Toast";

// 토스트는 어두운 면이라 상태 색을 아이콘에만 쓰고, 뜻은 문구로 함께 전달해요.
const StatusIcon = ({ status }: { status?: ToastStatus }) => {
  const className = "animate-pop shrink-0";
  switch (status) {
    case "success":
      return <CheckCircle2 size={20} className={`${className} text-state-success`} />;
    case "error":
      return <AlertCircle size={20} className={`${className} text-red-a100`} />;
    case "warning":
      return <AlertTriangle size={20} className={`${className} text-state-warning`} />;
    case "info":
    default:
      return <Info size={20} className={`${className} text-icon-white`} />;
  }
};

const ToastItem = ({ toast }: { toast: ToastMessage }) => {
  const { dismissToast, removeToast } = useToastStore();

  useEffect(() => {
    if (!toast.open) {
      // 닫히는 애니메이션이 끝난 뒤에 스토어에서 지워요.
      const timer = setTimeout(() => {
        removeToast(toast.id);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toast.open, toast.id, removeToast]);

  return (
    <Toast.Root
      open={toast.open}
      onOpenChange={(open) => {
        if (!open) {
          dismissToast(toast.id);
          if (toast.onClose) toast.onClose();
        }
      }}
      duration={toast.duration}
    >
      <StatusIcon status={toast.status} />
      <div className="min-w-0 flex-1">
        {toast.title && <Toast.Title>{toast.title}</Toast.Title>}
        {toast.description && <Toast.Description>{toast.description}</Toast.Description>}
        {toast.action && <Toast.Action onClick={toast.action.onClick}>{toast.action.label}</Toast.Action>}
      </div>
      <Toast.Close />
    </Toast.Root>
  );
};

export const GlobalToast = () => {
  const { toasts } = useToastStore();

  return (
    <>
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
      <Toast.Viewport />
    </>
  );
};

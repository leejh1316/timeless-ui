import { Toast as BaseToast, ToastRootProps } from "@timeless-ui/react";
import clsx from "clsx";
import { X } from "lucide-react";
import React, { forwardRef } from "react";

const ToastRoot = forwardRef<React.ComponentRef<typeof BaseToast.Root>, ToastRootProps>(({ className, children, ...props }, forwardedRef) => {
  return (
    <BaseToast.Root
      ref={forwardedRef}
      className={clsx(
        "shadow-16 pointer-events-auto flex w-full items-center gap-3 rounded-lg bg-alpha-black-70 px-4 py-3 backdrop-blur-10 md:w-[360px]",
        "data-[state=closed]:animate-toast-out data-[state=open]:animate-toast-in data-[swipe=end]:animate-swipe-out",
        className,
      )}
      {...props}
    >
      {children}
    </BaseToast.Root>
  );
});
ToastRoot.displayName = "Toast.Root";

const ToastTitle = forwardRef<React.ComponentRef<typeof BaseToast.Title>, React.ComponentPropsWithoutRef<typeof BaseToast.Title>>(
  ({ className, ...props }, ref) => <BaseToast.Title ref={ref} className={clsx("text-body-2 font-semibold text-text-white", className)} {...props} />,
);
ToastTitle.displayName = "Toast.Title";

const ToastDescription = forwardRef<
  React.ComponentRef<typeof BaseToast.Description>,
  React.ComponentPropsWithoutRef<typeof BaseToast.Description>
>(({ className, ...props }, ref) => (
  <BaseToast.Description ref={ref} className={clsx("text-body-3 text-alpha-white-85", className)} {...props} />
));
ToastDescription.displayName = "Toast.Description";

const ToastClose = forwardRef<React.ComponentRef<typeof BaseToast.Close>, React.ComponentPropsWithoutRef<typeof BaseToast.Close>>(
  ({ className, children, ...props }, ref) => (
    <BaseToast.Close
      ref={ref}
      aria-label="닫기"
      className={clsx("pressable shrink-0 cursor-pointer text-alpha-white-70 hover:text-icon-white", className)}
      {...props}
    >
      {children || <X size={16} />}
    </BaseToast.Close>
  ),
);
ToastClose.displayName = "Toast.Close";

const ToastAction = forwardRef<React.ComponentRef<typeof BaseToast.Action>, React.ComponentPropsWithoutRef<typeof BaseToast.Action>>(
  ({ className, ...props }, ref) => (
    <BaseToast.Action
      ref={ref}
      className={clsx(
        "pressable mt-2 inline-flex h-7 shrink-0 cursor-pointer items-center justify-center rounded-md bg-alpha-white-20 px-2.5 text-[12px] font-medium text-text-white",
        className,
      )}
      {...props}
    />
  ),
);
ToastAction.displayName = "Toast.Action";

const ToastViewport = forwardRef<React.ComponentRef<typeof BaseToast.Viewport>, React.ComponentPropsWithoutRef<typeof BaseToast.Viewport>>(
  ({ className, ...props }, ref) => (
    <BaseToast.Viewport
      ref={ref}
      className={clsx(
        // 모바일에서는 독 바(56px)와 바텀 버튼(72px)에 가리지 않게 그 위에 띄워요.
        "pointer-events-none fixed inset-x-5 bottom-[calc(88px+env(safe-area-inset-bottom,0px))] z-[100] flex flex-col items-center gap-2 outline-none md:bottom-8",
        className,
      )}
      {...props}
    />
  ),
);
ToastViewport.displayName = "Toast.Viewport";

export const Toast = {
  Provider: BaseToast.Provider,
  Root: ToastRoot,
  Title: ToastTitle,
  Description: ToastDescription,
  Action: ToastAction,
  Close: ToastClose,
  Viewport: ToastViewport,
};

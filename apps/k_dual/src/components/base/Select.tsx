import type { SelectContentProps, SelectIconProps, SelectItemProps, SelectTriggerProps } from "@timeless-ui/react";
import { Select as BaseSelect } from "@timeless-ui/react";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import { forwardRef } from "react";

interface TriggerProps extends SelectTriggerProps {
  /**
   * 높이 48, 42, 36px. 인풋, 버튼과 나란히 놓을 때는 같은 값을 써요.
   * @defaultValue "lg"
   */
  size?: "lg" | "md" | "sm";
  /**
   * `line`은 테두리가 있는 라운드 타입, `gray`는 BG 그레이 타입이에요.
   * @defaultValue "line"
   */
  tone?: "line" | "gray";
}

const triggerSizes = {
  lg: "h-12 px-4 text-[14px]",
  md: "h-[42px] px-3 text-[14px]",
  sm: "h-9 px-3 text-[13px]",
};

const SelectTrigger = forwardRef<React.ComponentRef<typeof BaseSelect.Trigger>, TriggerProps>((props, forwardRef) => {
  const { className, size = "lg", tone = "line", ...rest } = props;
  return (
    <BaseSelect.Trigger
      ref={forwardRef}
      {...rest}
      className={clsx(
        "pressable flex cursor-pointer items-center justify-between gap-x-3 rounded-md text-left text-text-main outline-none [--press-scale:0.98]",
        tone === "line"
          ? "border border-control-line bg-control-white hover:border-icon-disabled data-[state=open]:border-control-main"
          : "bg-control-bg hover:bg-control-bg-hover",
        triggerSizes[size],
        className,
      )}
    />
  );
});

const SelectIcon = forwardRef<React.ComponentRef<typeof BaseSelect.Icon>, SelectIconProps>((props, forwardRef) => {
  const { className, ...rest } = props;
  return (
    <BaseSelect.Icon ref={forwardRef} {...rest} className={clsx(className, "group shrink-0")}>
      <ChevronDown size={16} className="ease-spring text-icon-info transition-transform duration-500 group-data-[state=open]:rotate-180" />
    </BaseSelect.Icon>
  );
});

const SelectContent = forwardRef<React.ComponentRef<typeof BaseSelect.Content>, SelectContentProps>((props, forwardRef) => {
  const { className, ...rest } = props;
  return (
    <BaseSelect.Content
      ref={forwardRef}
      {...rest}
      className={clsx(
        "shadow-select max-h-[280px] origin-top overflow-auto rounded-md border border-control-line bg-control-white py-1",
        // 열리고 닫히는 transform은 Select가 인라인 스타일로 넣어요. 이징만 아주 살짝 튕기게 바꿔요.
        "ease-[cubic-bezier(0.3,1.2,0.5,1)]",
        className,
      )}
    />
  );
});

const SelectItem = forwardRef<React.ComponentRef<typeof BaseSelect.Item>, SelectItemProps>((props, forwardRef) => {
  const { className, ...rest } = props;
  return (
    <BaseSelect.Item
      ref={forwardRef}
      {...rest}
      className={clsx(
        "flex min-h-[42px] cursor-pointer items-center px-4 py-2 text-[14px] text-text-sub transition-colors select-none",
        "hover:bg-bg-light focus-visible:bg-bg-light",
        "data-[state=checked]:font-semibold data-[state=checked]:text-text-brand",
        className,
      )}
    />
  );
});

const Select = {
  ...BaseSelect,
  Trigger: SelectTrigger,
  Content: SelectContent,
  Item: SelectItem,
  Icon: SelectIcon,
};

export { Select };

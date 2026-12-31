import { Primitive, PrimitivePropsWithRef } from "@timeless-ui/react";
import clsx from "clsx";
import { ComponentRef, forwardRef } from "react";

interface InputProps extends Omit<PrimitivePropsWithRef<"input">, "size"> {
  /**
   * 높이 54, 48, 42, 36px. 버튼과 같은 단계라서 나란히 놓을 때는 버튼과 같은 값을 써요.
   * @defaultValue "lg"
   */
  inputSize?: "xl" | "lg" | "md" | "sm";
  /** true면 테두리와 포커스 외곽선을 `state-error`로 바꿔요. 안내 문구는 따로 그려야 해요. */
  invalid?: boolean;
}

const sizeClasses = {
  xl: "h-[54px] text-[16px]",
  lg: "h-12 text-[14px]",
  md: "h-[42px] text-[14px]",
  sm: "h-9 text-[13px]",
};

const Input = forwardRef<ComponentRef<typeof Primitive.input>, InputProps>((props, forwardedRef) => {
  const { className, inputSize = "lg", invalid, ...otherProps } = props;
  return (
    <Primitive.input
      ref={forwardedRef}
      aria-invalid={invalid || undefined}
      className={clsx(
        "peer w-full rounded-md border bg-control-white px-4 font-regular text-text-main",
        "transition-[border-color,box-shadow] duration-200 outline-none",
        "placeholder:text-text-disabled hover:border-icon-disabled",
        "disabled:bg-control-disabled disabled:text-text-disabled",
        invalid
          ? "border-state-error focus:shadow-[0_0_0_1px_var(--color-state-error)]"
          : "border-control-line focus:border-control-main focus:shadow-[0_0_0_1px_var(--color-control-main)]",
        sizeClasses[inputSize],
        className,
      )}
      {...otherProps}
    />
  );
});

export { Input };

import { Button as BaseButton } from "@timeless-ui/react";
import clsx from "clsx";
import { forwardRef } from "react";
import { Spinner, SpinnerColor } from "./Spinner";

type ButtonVariant = "primary" | "secondary" | "outline" | "text" | "danger" | "white" | "none";
type ButtonSize = "xl" | "lg" | "md" | "sm" | "xs" | "tiny";

interface ButtonProps extends React.ComponentProps<typeof BaseButton> {
  /** true면 라벨 대신 스피너만 보여주고 누를 수 없어요. */
  loading?: boolean;
  /**
   * 버튼 계층. 화면에서 가장 중요한 액션 하나에만 `primary`를 써요.
   *
   * - `primary`: BG 강조. 저장, 로그인 같은 주요 액션
   * - `secondary`: BG 비강조. 닫기, 보조 액션
   * - `outline`: Line 비강조. 필터, 부가 액션
   * - `text`: 텍스트 버튼. 전체보기 같은 부가 링크
   * - `danger`: 삭제처럼 되돌릴 수 없는 액션
   * - `white`: 브랜드 컬러 면 위에 올리는 흰색 버튼
   * - `none`: 스타일 없이 누름 효과만 줘요. 리스트 행이나 아이콘 버튼을 직접 꾸밀 때 써요.
   *
   * @defaultValue "none"
   */
  variant?: ButtonVariant;
  /**
   * 높이 54, 48, 42, 36, 32, 28px 6단계. `variant`가 `none`이면 적용하지 않아요.
   * @defaultValue "lg"
   */
  size?: ButtonSize;
  /** true면 `radius-full` 필 버튼이 되고 좌우 패딩이 넓어져요. */
  pill?: boolean;
  /** true면 부모 너비를 채워요. */
  full?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-control-main text-text-white hover:brightness-95",
  secondary: "bg-control-bg text-control-black hover:bg-control-bg-hover",
  outline: "border border-control-line bg-control-white text-control-black hover:bg-bg-light",
  text: "text-text-sub hover:text-text-main",
  danger: "bg-red-50 text-red-700 hover:brightness-95",
  white: "bg-control-white text-text-brand hover:bg-bg-light",
  none: "",
};

// 높이, 폰트, 최소 너비, 아이콘 간격은 Button 가이드의 사이즈 표를 따라요.
const sizeClasses: Record<ButtonSize, { base: string; padding: string; pill: string }> = {
  xl: { base: "h-[54px] min-w-[87px] gap-1.5 text-[16px] leading-[1.4] font-semibold", padding: "px-4", pill: "px-5" },
  lg: { base: "h-12 min-w-20 gap-1.5 text-[14px] leading-[1.45] font-semibold", padding: "px-4", pill: "px-5" },
  md: { base: "h-[42px] min-w-[72px] gap-1 text-[14px] leading-[1.45] font-semibold", padding: "px-3", pill: "px-4" },
  sm: { base: "h-9 min-w-[68px] gap-1 text-[13px] leading-[1.45] font-medium", padding: "px-3", pill: "px-3" },
  xs: { base: "h-8 min-w-[68px] gap-1 text-[13px] leading-[1.45] font-medium", padding: "px-3", pill: "px-3" },
  tiny: { base: "h-7 min-w-[61px] gap-1 text-[12px] leading-[1.45] font-medium", padding: "px-2.5", pill: "px-2.5" },
};

const spinnerColors: Record<ButtonVariant, SpinnerColor> = {
  primary: "white",
  secondary: "default",
  outline: "default",
  text: "default",
  danger: "danger",
  white: "primary",
  none: "primary",
};

const Button = forwardRef<React.ComponentRef<typeof BaseButton>, ButtonProps>((props, forwardedRef) => {
  const { loading, className, children, variant = "none", size = "lg", pill, full, ...rest } = props;
  const isStyled = variant !== "none";
  const sizeClass = sizeClasses[size];

  return (
    <BaseButton
      {...rest}
      ref={forwardedRef}
      loading={loading}
      className={clsx(
        "pressable cursor-pointer select-none data-[disabled=true]:cursor-auto",
        isStyled && [
          "inline-flex shrink-0 items-center justify-center whitespace-nowrap",
          variantClasses[variant],
          variant === "text" ? "gap-0.5 text-[13px] font-medium" : [sizeClass.base, pill ? sizeClass.pill : sizeClass.padding],
          pill ? "rounded-full" : "rounded-md",
          // 로딩 중에는 원래 색을 유지하고, 비활성화일 때만 회색 면으로 바꿔요.
          !loading &&
            "data-[disabled=true]:border-transparent data-[disabled=true]:bg-control-disabled data-[disabled=true]:text-text-disabled data-[disabled=true]:hover:brightness-100",
        ],
        full && "w-full",
        className,
      )}
    >
      {loading ? <Spinner size="sm" color={spinnerColors[variant]} /> : children}
    </BaseButton>
  );
});

export { Button };
export type { ButtonProps };

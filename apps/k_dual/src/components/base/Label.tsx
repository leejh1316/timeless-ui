import { Primitive, PrimitivePropsWithRef } from "@timeless-ui/react";
import clsx from "clsx";

export type LabelColor = "primary" | "secondary" | "danger" | "warning" | "info" | "default" | "glass";
interface LabelProps extends PrimitivePropsWithRef<"span"> {
  /**
   * 뱃지 색. 상태의 뜻에 맞춰 골라요.
   *
   * - `primary`: 완료, 긍정
   * - `secondary`: 수행평가처럼 따로 구분할 항목
   * - `danger`: 미작성, 삭제
   * - `warning`: 부분작성. orange 계열은 대비가 3.46:1이라 deep-orange를 써요.
   * - `info`: 진행 중, 새 글
   * - `default`: 중립
   * - `glass`: 브랜드 컬러 면이나 이미지 위
   */
  color: LabelColor;
}

/** 상태를 알려주는 셀링아이콘(컬러 뱃지 타입). 높이 22px, 좌우 여백 8px로 고정이에요. 여러 개를 놓을 때 간격은 4px이에요. */
const Label = ({ color = "primary", className, ...props }: LabelProps) => {
  return (
    <Primitive.span
      {...props}
      className={clsx(
        "text-caption-3 inline-flex h-[22px] shrink-0 items-center rounded-xs px-2 py-[3px] font-medium whitespace-nowrap",
        {
          "bg-teal-50 text-teal-900": color === "primary",
          "bg-purple-50 text-purple-900": color === "secondary",
          "bg-red-50 text-red-700": color === "danger",
          "bg-deep-orange-50 text-deep-orange-900": color === "warning",
          "bg-blue-50 text-blue-900": color === "info",
          "bg-bg-regular text-text-sub": color === "default",
          "bg-alpha-white-20 text-text-white backdrop-blur-10": color === "glass",
        },
        className,
      )}
    />
  );
};

export { Label };

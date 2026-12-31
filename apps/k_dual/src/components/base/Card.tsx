import { Primitive, PrimitivePropsWithRef } from "@timeless-ui/react";
import clsx from "clsx";
import { forwardRef } from "react";

type CardProps = PrimitivePropsWithRef<"div">;

/** 흰색 면의 카드. 회색 화면 배경 위에 올려서 콘텐츠를 한 덩어리로 묶어요. 안쪽 패딩은 쓰는 쪽에서 정해요. */
const CardRoot = forwardRef<React.ComponentRef<typeof Primitive.div>, CardProps>((props, forwardedRef) => {
  const { className, ...otherProps } = props;
  return <Primitive.div ref={forwardedRef} className={clsx("shadow-icon-card relative block rounded-xl bg-bg-white", className)} {...otherProps} />;
});
CardRoot.displayName = "Card.Root";

const CardHeader = forwardRef<React.ComponentRef<typeof Primitive.div>, PrimitivePropsWithRef<"div">>((props, forwardedRef) => {
  const { className, ...otherProps } = props;
  return <Primitive.div ref={forwardedRef} className={clsx("mb-4 flex items-center justify-between gap-3", className)} {...otherProps} />;
});
CardHeader.displayName = "Card.Header";

const CardTitle = forwardRef<React.ComponentRef<typeof Primitive.h2>, PrimitivePropsWithRef<"h2">>((props, forwardedRef) => {
  const { className, ...otherProps } = props;
  return <Primitive.h2 ref={forwardedRef} className={clsx("text-title-5 font-semibold text-text-main", className)} {...otherProps} />;
});
CardTitle.displayName = "Card.Title";

const Card = {
  Root: CardRoot,
  Header: CardHeader,
  Title: CardTitle,
};

export { Card };
export type { CardProps };

import clsx from "clsx";

interface SkeletonProps {
  /** 크기와 모서리 반경은 Tailwind 클래스로 정해요. */
  className?: string;
}
export const Skeleton = ({ className }: SkeletonProps) => {
  return <div className={clsx("skeleton rounded-md", className)}></div>;
};

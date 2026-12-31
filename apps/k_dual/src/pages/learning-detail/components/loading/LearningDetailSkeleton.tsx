import { Skeleton } from "@src/components/base/Skeleton";

// 작성 폼은 로딩 중에도 그대로 보여주므로, 오른쪽 정보 영역만 스켈레톤으로 채워요.
const LearningDetailSkeleton = () => {
  return (
    <>
      {[212, 120, 168].map((height) => (
        <div key={height} className="mt-10 md:first:mt-8">
          <Skeleton className="mb-3 h-7 w-24" />
          <div className="skeleton rounded-xl" style={{ height }} />
        </div>
      ))}
    </>
  );
};

export default LearningDetailSkeleton;

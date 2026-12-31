import { Card } from "@src/components/base/Card";
import { ArrowRight, FolderUp } from "lucide-react";
import { Link } from "react-router";

interface FinalResultLinkProps {
  lmsId: number | string;
}
const FinalResultLink = ({ lmsId }: FinalResultLinkProps) => {
  return (
    <Card.Root className="w-full">
      <Link
        to={`/learning-log/${lmsId}/final-result`}
        viewTransition
        className="group flex items-center gap-3 px-5 py-5 md:px-8 md:py-6"
      >
        <div className="bg-primary-50 text-primary-600 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
          <FolderUp size={18} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-base font-bold text-gray-900">최종결과물</div>
          <div className="mt-0.5 text-xs text-gray-500">결과물과 보고서를 제출해요</div>
        </div>
        <ArrowRight size={16} className="shrink-0 text-gray-400 transition-colors group-hover:text-teal-600" />
      </Link>
    </Card.Root>
  );
};

export default FinalResultLink;

import { WeeklySchedule } from "@src/api/schema/lms/lms-main";
import { Button } from "@src/components/base/Button";
import { Label } from "@src/components/base/Label";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";

interface CurrentWeekReportProps {
  schedule: WeeklySchedule;
  courseId?: number;
  courseName?: string;
}
/** 이번 주에 쓸 학습일지를 알려주는 홈 배너. 화면에서 하나뿐인 주요 액션이에요. */
const CurrentWeekReport = ({ schedule, courseId, courseName }: CurrentWeekReportProps) => {
  const navigate = useNavigate();
  return (
    <div className="shadow-16 relative overflow-hidden rounded-2xl bg-linear-to-br from-brand-main to-brand-sub-2 p-6 text-text-white md:p-8">
      <span aria-hidden className="animate-float absolute -top-16 -right-10 h-48 w-48 rounded-full bg-brand-sub-1 opacity-40 blur-30" />
      <span aria-hidden className="animate-float absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-alpha-white-15 blur-30 [animation-delay:-3s]" />

      <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap gap-1">
            <Label color="glass">이번 주</Label>
            {schedule.isEvaluation && <Label color="glass">수행평가</Label>}
          </div>
          <h2 className="text-title-2 mt-3 font-semibold">{schedule.week}주차 학습일지</h2>
          <p className="text-body-2 mt-1 font-medium break-keep text-alpha-white-85">{schedule.title}</p>
          <p className="text-caption-1 mt-3 text-alpha-white-70">
            {[courseName, schedule.period.replace(/-/g, ".")].filter(Boolean).join(" · ")}
          </p>
        </div>
        <Button
          variant="white"
          size="lg"
          className="w-full md:w-auto"
          onClick={() => navigate(`/learning-log/${courseId}/detail/${schedule.week}`, { viewTransition: true })}
        >
          작성하러 가기
          <ArrowRight size={20} />
        </Button>
      </div>
    </div>
  );
};

export default CurrentWeekReport;

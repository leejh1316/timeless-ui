import { WeeklySchedule } from "@src/api/schema/lms/lms-main";
import { Button } from "@src/components/base/Button";
import { Label } from "@src/components/base/Label";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";

interface CurrentWeekReportProps {
  userName: string;
  schedule: WeeklySchedule;
  courseId?: number;
  courseName?: string;
  /** 그리드에서 차지할 칸 */
  className?: string;
}
/** 이번 주에 쓸 학습일지를 알려주는 홈의 가장 큰 칸. 인사말과 화면에서 하나뿐인 주요 액션을 담아요. */
const CurrentWeekReport = ({ userName, schedule, courseId, courseName, className }: CurrentWeekReportProps) => {
  const navigate = useNavigate();
  return (
    <div
      className={`shadow-16 animate-rise relative flex min-h-[264px] flex-col justify-between gap-8 overflow-hidden rounded-2xl bg-linear-to-br from-brand-main to-brand-sub-2 p-6 text-text-white ${className ?? ""}`}
    >
      <span aria-hidden className="animate-float absolute -top-16 -right-10 h-48 w-48 rounded-full bg-brand-sub-1 opacity-40 blur-30" />

      <div className="relative flex items-center justify-between gap-3">
        <p className="text-body-2 min-w-0 truncate font-medium text-alpha-white-85">{userName}님, 반가워요</p>
        <div className="flex shrink-0 gap-1">
          <Label color="glass">이번 주</Label>
          {schedule.isEvaluation && <Label color="glass">수행평가</Label>}
        </div>
      </div>

      <div className="relative">
        <p className="text-caption-1 text-alpha-white-70">{[courseName, schedule.period.replace(/-/g, ".")].filter(Boolean).join(" · ")}</p>
        <h1 className="mt-1.5 text-[22px] leading-[1.35] font-semibold break-keep">
          {schedule.week}주차 학습일지를
          <br />
          작성할 차례예요
        </h1>
        <p className="text-body-2 mt-2 line-clamp-2 break-keep text-alpha-white-85">{schedule.title}</p>
        <Button
          variant="white"
          size="lg"
          className="mt-5 w-full md:w-auto"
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

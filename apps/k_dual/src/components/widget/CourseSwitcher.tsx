import { useFetchMyCourseList } from "@src/api/endpoints/my";
import { Button } from "@src/components/base/Button";
import { Sheet } from "@src/components/base/Sheet";
import { Skeleton } from "@src/components/base/Skeleton";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { CourseList, SemesterSelect, useMyCourse } from "./MyCourseWidget";

interface CourseSwitcherProps {
  /** 지금 보고 있는 과목 이름. 없으면 스켈레톤을 보여줘요. */
  courseName?: string;
  /** 지금 보고 있는 과목의 id. 목록에서 이 과목을 강조해요. */
  activeId?: number | string;
  /**
   * 과목을 골랐을 때 이동할 경로.
   * @defaultValue 과목의 학습일지 경로(`/learning-log/{lmsId}`)
   */
  getCoursePath?: (courseId: number) => string;
  /**
   * true면 코너 타이틀 크기로 줄여요. 화면 타이틀이 따로 있을 때 써요.
   * @defaultValue false
   */
  compact?: boolean;
}

/** 과목 이름을 누르면 과목 선택 팝업을 여는 화면 타이틀. 과목 단위 화면의 맨 위에 둬요. */
const CourseSwitcher = ({ courseName, activeId, getCoursePath, compact = false }: CourseSwitcherProps) => {
  const { data: courseData } = useFetchMyCourseList();
  const [open, setOpen] = useState(false);
  const state = useMyCourse(courseData);

  return (
    <Sheet
      open={open}
      onOpenChange={setOpen}
      title="과목 선택"
      headerExtra={<SemesterSelect state={state} />}
      trigger={
        <Button className="group -mx-2 flex max-w-full items-center gap-1 rounded-lg px-2 py-1 text-left hover:bg-bg-regular [--press-scale:0.98]">
          <span className={clsx(compact ? "text-title-4" : "text-headline-4", "min-w-0 font-semibold break-keep text-text-main")}>
            {courseName ?? <Skeleton className="h-8 w-56" />}
          </span>
          <ChevronDown size={24} strokeWidth={1.5} className="ease-spring shrink-0 text-icon-info transition-transform duration-500 group-data-[state=open]:rotate-180" />
        </Button>
      }
    >
      <div className="min-h-[240px]">
        <CourseList state={state} activeId={activeId} getCoursePath={getCoursePath} onNavigate={() => setOpen(false)} />
      </div>
    </Sheet>
  );
};

export default CourseSwitcher;

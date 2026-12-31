import { useFetchMyCourseList } from "@src/api/endpoints/my";
import { Course, MyCourseListSchema } from "@src/api/schema/my/my-course";
import { IconListItem, IconTile } from "@src/components/base/ListItem";
import { Select } from "@src/components/base/Select";
import { Skeleton } from "@src/components/base/Skeleton";
import { stagger } from "@src/utils/stagger";
import { useState } from "react";
import { useNavigate } from "react-router";

const defaultCoursePath = (courseId: number) => `/learning-log/${courseId}`;

/**
 * 수강 과목 목록과 학기 필터의 상태. 목록(`CourseList`)과 필터(`SemesterSelect`)를 서로 다른 자리에 그릴 수 있게 나눠 뒀어요.
 *
 * @param defaultCourseData 학기를 고르기 전에 보여줄 첫 목록. 학기 선택지도 여기서 가져와요.
 */
export const useMyCourse = (defaultCourseData?: MyCourseListSchema) => {
  const [selectedSemester, setSelectedSemester] = useState<string | null>(null);
  const semester = selectedSemester ?? defaultCourseData?.semesterList[0]?.value ?? null;
  // 학기를 직접 고른 뒤에만 다시 조회해요. 그 전에는 defaultCourseData를 보여줘요.
  const { data, isLoading } = useFetchMyCourseList(selectedSemester ? { sTermNo: selectedSemester, sordertype: "ASC" } : undefined);

  return {
    semester,
    setSemester: setSelectedSemester,
    semesterList: defaultCourseData?.semesterList ?? [],
    courseList: (selectedSemester ? data?.courseList : defaultCourseData?.courseList) ?? [],
    isLoading: selectedSemester ? isLoading : !defaultCourseData,
  };
};

type MyCourseState = ReturnType<typeof useMyCourse>;

export const SemesterSelect = ({ state }: { state: MyCourseState }) => (
  <Select.Root value={state.semester} onValueChange={(value) => typeof value === "string" && state.setSemester(value)}>
    <Select.Trigger size="sm" tone="gray" aria-label="학기 선택" className="shrink-0">
      <Select.Value placeholder="학기 선택" />
      <Select.Icon />
    </Select.Trigger>
    <Select.Portal>
      <Select.View className="z-[60]">
        <Select.Content>
          {state.semesterList.map((semester) => (
            <Select.Item value={semester.value} textValue={semester.label} key={semester.value}>
              {semester.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select.View>
    </Select.Portal>
  </Select.Root>
);

interface CourseListProps {
  state: MyCourseState;
  /** 과목을 누른 뒤에 호출해요. 팝업을 닫을 때 써요. */
  onNavigate?: (courseId: number) => void;
  /**
   * 과목을 눌렀을 때 이동할 경로.
   * @defaultValue 과목의 학습일지 경로(`/learning-log/{lmsId}`)
   */
  getCoursePath?: (courseId: number) => string;
  /** 지금 보고 있는 과목의 id. 목록에서 이 과목을 강조해요. */
  activeId?: number | string;
}
export const CourseList = ({ state, onNavigate, getCoursePath = defaultCoursePath, activeId }: CourseListProps) => {
  const navigate = useNavigate();

  if (state.isLoading) {
    return (
      <div className="p-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex h-16 items-center gap-3 px-2">
            <Skeleton className="h-10 w-10 rounded-xl" />
            <div className="min-w-0 flex-1">
              <Skeleton className="mb-1.5 h-5 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (state.courseList.length === 0) {
    return <p className="text-body-2 px-5 py-12 text-center text-text-sub">이 학기에 수강한 과목을 찾지 못했어요. 다른 학기를 선택해보세요.</p>;
  }

  return (
    // 학기를 바꾸면 목록이 처음부터 다시 등장하도록 key를 줘요.
    <ul key={state.semester} className="p-2">
      {state.courseList.map((course: Course, index) => {
        const isActive = String(course.lmsId) === String(activeId);
        return (
          <li key={course.lmsId} className="animate-rise" style={stagger(index)}>
            <IconListItem
              aria-current={isActive ? "true" : undefined}
                            icon={<IconTile className={isActive ? "bg-brand-main! text-text-white!" : undefined}>{course.credits}학점</IconTile>}
              title={course.courseName}
              description={[`${course.professor} 교수`, course.companyTeacher && `${course.companyTeacher} 현장교사`, course.department]
                .filter(Boolean)
                .join(" · ")}
              onClick={() => {
                navigate(getCoursePath(course.lmsId), { viewTransition: true });
                onNavigate?.(course.lmsId);
              }}
            />
          </li>
        );
      })}
    </ul>
  );
};

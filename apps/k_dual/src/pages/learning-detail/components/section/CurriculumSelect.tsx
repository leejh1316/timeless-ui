import { TrainingInfo } from "@src/api/schema/lms/lms-detail";
import { Select } from "@src/components/base/Select";
import { useNavigate, useParams } from "react-router";

interface CurriculumSelectProps {
  traningData: TrainingInfo;
}
const CurriculumSelect = ({ traningData }: CurriculumSelectProps) => {
  const params = useParams<{ id: string; week: string }>();
  const navigate = useNavigate();
  return (
    <Select.Root
      value={params.week}
      onValueChange={(value) => {
        // Select는 선택된 항목을 다시 누르면 null로 선택을 해제해요. 여기서는 현재 주차를 유지해요.
        if (typeof value !== "string" || value === params.week) return;
        navigate(`/learning-log/${params.id}/detail/${value}`, { viewTransition: true });
      }}
    >
      <Select.Trigger className="w-full font-semibold" aria-label="주차 선택">
        <Select.Value placeholder="주차를 선택해주세요" className="truncate whitespace-nowrap" />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.View className="z-[60]">
          <Select.Content className="max-w-[calc(100vw-40px)]">
            {traningData.inningList.map((inning) => (
              <Select.Item key={inning.value} textValue={inning.label} value={inning.value}>
                {inning.label}
              </Select.Item>
            ))}
          </Select.Content>
        </Select.View>
      </Select.Portal>
    </Select.Root>
  );
};

export default CurriculumSelect;

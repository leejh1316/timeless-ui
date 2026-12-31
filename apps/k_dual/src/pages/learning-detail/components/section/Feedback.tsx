import { Feedbacks } from "@src/api/schema/lms/lms-detail";
import { Card } from "@src/components/base/Card";
import { Page } from "@src/components/layout/Page";

interface FeedbackProps {
  feedbackData?: Feedbacks;
}
const EMPTY_MESSAGE = "피드백이 등록되면 여기에 보여드릴게요.";

const Feedback = ({ feedbackData }: FeedbackProps) => {
  const rows = [
    { label: "현장교사", value: feedbackData?.companyTeacher },
    { label: "지도교수", value: feedbackData?.professor },
  ];
  return (
    <Page.Section title="피드백">
      <Card.Root className="divide-y divide-line-light px-5">
        {rows.map((row) => (
          <div key={row.label} className="py-4">
            <div className="text-caption-2 text-text-info">{row.label}</div>
            <p className={`text-body-2 mt-1 whitespace-pre-wrap ${row.value ? "text-text-main" : "text-text-sub"}`}>{row.value || EMPTY_MESSAGE}</p>
          </div>
        ))}
      </Card.Root>
    </Page.Section>
  );
};

export default Feedback;

import { Page } from "@src/components/layout/Page";
import { ClipboardList } from "lucide-react";

interface TaskFeedbackProps {
  /** 비어 있으면 과제가 없는 주차라 아무것도 그리지 않아요. */
  taskFeedbackMessage?: string;
}
const TaskFeedback = ({ taskFeedbackMessage = "" }: TaskFeedbackProps) => {
  if (taskFeedbackMessage.length === 0) return null;
  return (
    <Page.Section title="과제">
      <div className="flex gap-3 rounded-xl bg-brand-subtle p-5">
        <ClipboardList size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-icon-brand" />
        <p className="text-body-2 min-w-0 whitespace-pre-wrap text-text-main">{taskFeedbackMessage}</p>
      </div>
    </Page.Section>
  );
};

export default TaskFeedback;

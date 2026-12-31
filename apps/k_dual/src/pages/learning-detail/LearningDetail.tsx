import { useFetchLmsLearningDetail } from "@src/api/endpoints/lms";
import { Button } from "@src/components/base/Button";
import { Skeleton } from "@src/components/base/Skeleton";
import { Page } from "@src/components/layout/Page";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import LearningDetailSkeleton from "./components/loading/LearningDetailSkeleton";
import CurriculumSelect from "./components/section/CurriculumSelect";
import EditForm from "./components/section/EditForm";
import Feedback from "./components/section/Feedback";
import TaskFeedback from "./components/section/TaskFeedback";
import TrainingInfo from "./components/section/TrainingInfo";

const LearningDetail = () => {
  const navigate = useNavigate();
  const params = useParams<{ id: string; week: string }>();
  const { data, isPlaceholderData } = useFetchLmsLearningDetail({
    lmsId: params.id!,
    week: params.week!,
  });

  // 주차를 바꾸는 동안 data는 이전 주차의 값이에요. 훈련 목록은 주차와 무관해서 그대로 쓰고, 나머지는 새 데이터가 올 때까지 비워둬요.
  const detail = isPlaceholderData ? undefined : data;

  return (
    <>
      <Page.Root className="mt-6 space-y-4 md:mt-10 md:space-y-6">
        <Page.Section>
          <Page.Content className="flex flex-col gap-4 md:grid md:grid-cols-[7fr_3fr] md:items-center md:justify-between md:gap-x-6">
            <div className="flex min-w-0 items-center">
              <Button
                onClick={() => {
                  navigate(`/learning-log/${params.id}`, { viewTransition: true });
                }}
                color="none"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-gray-800"
              >
                <ArrowLeft size={20} className="" />
              </Button>
              <h2 className="ml-3 text-xl font-bold md:text-2xl">학습활동서 작성</h2>
            </div>
            <div className="w-full min-w-0">
              {data ? <CurriculumSelect traningData={data.trainingInfo} /> : <Skeleton className="h-10 w-full rounded-xl" />}
            </div>
          </Page.Content>
        </Page.Section>
        <Page.Section>
          <Page.Content className="flex flex-col gap-6 md:grid md:grid-cols-[7fr_3fr] md:gap-x-6">
            <div className="flex min-w-0 flex-col gap-y-4 md:gap-y-6">
              <EditForm key={`${params.id}-${params.week}`} detail={detail} />
            </div>
            <div className="flex min-w-0 flex-col gap-y-4 md:gap-y-6">
              {detail ? (
                <>
                  <TrainingInfo
                    ncsInfo={detail.ncsInfo}
                    title={detail.trainingInfo.title}
                    status={detail.status}
                    periodInfo={detail.periodInfo}
                  />
                  <TaskFeedback taskFeedbackMessage={detail.activityForm.feedback} />
                  <Feedback feedbackData={detail.feedbacks} />
                </>
              ) : (
                <LearningDetailSkeleton />
              )}
            </div>
          </Page.Content>
        </Page.Section>
      </Page.Root>
    </>
  );
};
export default LearningDetail;

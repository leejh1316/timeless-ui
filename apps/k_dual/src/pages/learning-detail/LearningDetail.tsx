import { useFetchLmsLearningDetail } from "@src/api/endpoints/lms";
import { Skeleton } from "@src/components/base/Skeleton";
import { Page } from "@src/components/layout/Page";
import { useParams } from "react-router";
import LearningDetailSkeleton from "./components/loading/LearningDetailSkeleton";
import CurriculumSelect from "./components/section/CurriculumSelect";
import EditForm from "./components/section/EditForm";
import Feedback from "./components/section/Feedback";
import TaskFeedback from "./components/section/TaskFeedback";
import TrainingInfo from "./components/section/TrainingInfo";

const LearningDetail = () => {
  const params = useParams<{ id: string; week: string }>();
  const { data, isPlaceholderData } = useFetchLmsLearningDetail({
    lmsId: params.id!,
    week: params.week!,
  });

  // 주차를 바꾸는 동안 data는 이전 주차의 값이에요. 훈련 목록은 주차와 무관해서 그대로 쓰고, 나머지는 새 데이터가 올 때까지 비워둬요.
  const detail = isPlaceholderData ? undefined : data;

  return (
    <>
      <title>학습활동서 작성 - K-dual</title>
      <Page.Root>
        <Page.Header title="학습활동서 작성" backTo={`/learning-log/${params.id}`} />
        <Page.Grid>
          <div className="min-w-0">
            <Page.Section className="mt-4! md:mt-8!">
              {data ? <CurriculumSelect traningData={data.trainingInfo} /> : <Skeleton className="h-12 w-full" />}
            </Page.Section>
            <EditForm key={`${params.id}-${params.week}`} detail={detail} />
          </div>
          <div className="min-w-0">
            {detail ? (
              <>
                <TrainingInfo ncsInfo={detail.ncsInfo} status={detail.status} periodInfo={detail.periodInfo} />
                <TaskFeedback taskFeedbackMessage={detail.activityForm.feedback} />
                <Feedback feedbackData={detail.feedbacks} />
              </>
            ) : (
              <LearningDetailSkeleton />
            )}
          </div>
        </Page.Grid>
      </Page.Root>
    </>
  );
};
export default LearningDetail;

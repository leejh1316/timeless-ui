import { NcsInfo, PeriodInfo } from "@src/api/schema/lms/lms-detail";
import { Card } from "@src/components/base/Card";
import { Label } from "@src/components/base/Label";
import { Page } from "@src/components/layout/Page";
import { ApprovalStatusEnum, ApprovalStatusLabel } from "@src/const/ApprovalStatus";

interface TrainingInfoProps {
  ncsInfo: NcsInfo;
  periodInfo: PeriodInfo;
  status: string;
}
const TrainingInfo = ({ ncsInfo, periodInfo, status }: TrainingInfoProps) => {
  const statusLabel = ApprovalStatusLabel[status as ApprovalStatusEnum];
  const rows = [
    { label: "진행기간", value: periodInfo?.period, wide: true },
    { label: "NCS 능력단위", value: ncsInfo?.unit, wide: true },
    { label: "NCS 능력단위요소", value: ncsInfo?.element, wide: true },
    { label: "훈련시간", value: periodInfo?.trainingHours },
  ];
  return (
    <Page.Section
      title="훈련 정보"
      className="md:mt-8!"
      action={statusLabel && <Label color={status === ApprovalStatusEnum.APPROVED ? "primary" : "default"}>{statusLabel}</Label>}
    >
      <Card.Root className="p-5">
        <dl className="grid grid-cols-2 gap-x-3 gap-y-4">
          {rows.map((row) => (
            <div key={row.label} className={row.wide ? "col-span-2" : undefined}>
              <dt className="text-caption-2 text-text-info">{row.label}</dt>
              <dd className="text-body-2 mt-0.5 font-medium text-text-main">{row.value ?? "-"}</dd>
            </div>
          ))}
        </dl>
      </Card.Root>
    </Page.Section>
  );
};

export default TrainingInfo;

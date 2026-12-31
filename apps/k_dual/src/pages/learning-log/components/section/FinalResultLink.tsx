import { Card } from "@src/components/base/Card";
import { IconListItem, IconTile } from "@src/components/base/ListItem";
import { Page } from "@src/components/layout/Page";
import { FolderUp } from "lucide-react";
import { useNavigate } from "react-router";

interface FinalResultLinkProps {
  lmsId: number | string;
}
const FinalResultLink = ({ lmsId }: FinalResultLinkProps) => {
  const navigate = useNavigate();
  return (
    <Page.Section className="mt-10!">
      <Card.Root className="p-2">
        <IconListItem
          icon={
            <IconTile className="bg-brand-subtle! text-text-brand!">
              <FolderUp size={20} strokeWidth={1.5} />
            </IconTile>
          }
          title="최종결과물"
          description="결과물과 보고서를 제출해요"
          onClick={() => navigate(`/learning-log/${lmsId}/final-result`, { viewTransition: true })}
        />
      </Card.Root>
    </Page.Section>
  );
};

export default FinalResultLink;

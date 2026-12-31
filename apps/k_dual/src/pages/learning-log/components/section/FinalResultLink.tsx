import { Card } from "@src/components/base/Card";
import { IconListItem, IconTile } from "@src/components/base/ListItem";
import { FolderUp } from "lucide-react";
import { useNavigate } from "react-router";

interface FinalResultLinkProps {
  lmsId: number | string;
}
const FinalResultLink = ({ lmsId }: FinalResultLinkProps) => {
  const navigate = useNavigate();
  return (
    <Card.Root className="p-2">
      <IconListItem
        icon={
          <IconTile className="bg-brand-subtle! text-text-brand!">
            <FolderUp size={20} strokeWidth={1.5} />
          </IconTile>
        }
        title="최종결과물"
        description="결과물, 보고서 제출"
        onClick={() => navigate(`/learning-log/${lmsId}/final-result`, { viewTransition: true })}
      />
    </Card.Root>
  );
};

export default FinalResultLink;

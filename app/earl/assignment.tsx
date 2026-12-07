
import { PageBody, PageWrapper } from "@/components/portal/PageFrame";
import { EarlAssignmentWorkspace } from "@/components/earl/EarlAssignmentWorkspace";

export const EarlAssignment = ({
  assignmentId,
}: {
  assignmentId: string;
}) => {
  return (
    <PageWrapper>
      <PageBody>
        <EarlAssignmentWorkspace assignmentId={assignmentId} />
      </PageBody>
    </PageWrapper>
  );
};

export default EarlAssignment;

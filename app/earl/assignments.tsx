import { PageBody, PageWrapper } from "@/components/portal/PageFrame";
import { EarlAssignmentsView } from "@/components/earl/EarlAssignmentsView";

export const EarlAssignments = () => {
  return (
    <PageWrapper>
      <PageBody>
        <EarlAssignmentsView />
      </PageBody>
    </PageWrapper>
  );
};
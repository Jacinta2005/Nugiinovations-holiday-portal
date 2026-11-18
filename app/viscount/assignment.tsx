import { notFound } from "next/navigation";
import { AssignmentDetail } from "@/components/portal/AssignmentDetail";
import { PageBody, PageWrapper } from "@/components/portal/PageFrame";
import { findAssignment } from "@/lib/portal/content";

export const ViscountAssignment = ({ assignmentId }: { assignmentId: string }) => {
  const assignment = findAssignment(assignmentId);
  if (!assignment || assignment.kind === "python") notFound();
  return (
    <PageWrapper>
      <PageBody>
        <AssignmentDetail assignment={assignment} />
      </PageBody>
    </PageWrapper>
  );
};

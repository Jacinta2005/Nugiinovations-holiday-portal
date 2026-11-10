import { notFound } from "next/navigation";
import { AssignmentDetail } from "@/components/portal/AssignmentDetail";
import { ClassPreview } from "@/components/portal/ClassPreview";
import { findAssignment } from "@/lib/portal/content";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const AssignmentPage = async ({ params }: { params: Promise<{ assignmentId: string }> }) => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "VISCOUNT") return <ClassPreview tier={session.classTier} />;
  const { assignmentId } = await params;
  const assignment = findAssignment(assignmentId);
  if (!assignment || assignment.kind === "python") notFound();
  return <AssignmentDetail assignment={assignment} />;
};

export default AssignmentPage;


import { BaronAssignment } from "@/app/baron/assignment";
import { EarlAssignment } from "@/app/earl/assignment";
import { ViscountAssignment } from "@/app/viscount/assignment";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const AssignmentPage = async ({
  params,
}: {
  params: Promise<{ assignmentId: string }>;
}) => {
  const session = await requireRole(UserType.STUDENT);
  const { assignmentId } = await params;

  if (session.classTier === "BARON") {
    return <BaronAssignment />;
  }

  if (session.classTier === "EARL") {
    return <EarlAssignment assignmentId={assignmentId} />;
  }

  return <ViscountAssignment assignmentId={assignmentId} />;
};

export default AssignmentPage;

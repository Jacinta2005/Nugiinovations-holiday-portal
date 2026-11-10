import { AssignmentsView } from "@/components/portal/AssignmentsView";
import { ClassPreview } from "@/components/portal/ClassPreview";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const AssignmentsPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "VISCOUNT") return <ClassPreview tier={session.classTier} />;
  return <AssignmentsView />;
};

export default AssignmentsPage;

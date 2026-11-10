import { ClassPreview } from "@/components/portal/ClassPreview";
import { DashboardView } from "@/components/portal/DashboardView";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const StudentDashboardPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "VISCOUNT") return <ClassPreview tier={session.classTier} />;
  return <DashboardView user={session} />;
};

export default StudentDashboardPage;

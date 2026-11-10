import { ClassPreview } from "@/components/portal/ClassPreview";
import { ProgressView } from "@/components/portal/ProgressView";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const ProgressPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "VISCOUNT") return <ClassPreview tier={session.classTier} />;
  return <ProgressView />;
};

export default ProgressPage;

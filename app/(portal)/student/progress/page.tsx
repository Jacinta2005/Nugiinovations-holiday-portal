import { ClassPreview } from "@/components/portal/ClassPreview";
import { ProgressView } from "@/components/portal/ProgressView";
import { BaronProgressView } from "@/components/baron/BaronScreens";
import { requireRole } from "@/lib/portal/get-session";
import { getActiveBaronChild } from "@/lib/portal/baron-session";
import { UserType } from "@/lib/types/users";

const ProgressPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier === "BARON") {
    const child = await getActiveBaronChild();
    return <BaronProgressView child={child} />;
  }
  if (session.classTier !== "VISCOUNT") return <ClassPreview tier={session.classTier} />;
  return <ProgressView />;
};

export default ProgressPage;

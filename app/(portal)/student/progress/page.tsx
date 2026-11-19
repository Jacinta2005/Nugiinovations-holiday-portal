import { EarlProgress } from "@/app/earl/progress";
import { ViscountProgress } from "@/app/viscount/progress";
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
  if (session.classTier === "EARL") return <EarlProgress />;
  return <ViscountProgress />;
};

export default ProgressPage;

import { BaronProgress } from "@/app/baron/progress";
import { EarlProgress } from "@/app/earl/progress";
import { ViscountProgress } from "@/app/viscount/progress";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const ProgressPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier === "BARON") return <BaronProgress />;
  if (session.classTier === "EARL") return <EarlProgress />;
  return <ViscountProgress />;
};

export default ProgressPage;

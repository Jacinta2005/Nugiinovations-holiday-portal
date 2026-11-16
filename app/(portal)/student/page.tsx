import { BaronOverview } from "@/app/baron/overview";
import { EarlOverview } from "@/app/earl/overview";
import { ViscountOverview } from "@/app/viscount/overview";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const StudentDashboardPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier === "BARON") return <BaronOverview />;
  if (session.classTier === "EARL") return <EarlOverview />;
  return <ViscountOverview user={session} />;
};

export default StudentDashboardPage;

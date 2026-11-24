import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { EarlOverview } from "@/app/earl/overview";
import { ViscountOverview } from "@/app/viscount/overview";
import { BaronHomeView } from "@/components/baron/BaronHomeView";
import { requireRole } from "@/lib/portal/get-session";
import { baronChildCookie, getActiveBaronChild } from "@/lib/portal/baron-session";
import { UserType } from "@/lib/types/users";

const StudentDashboardPage = async () => {
  const session = await requireRole(UserType.STUDENT);

  if (session.classTier === "BARON") {
    const jar = await cookies();
    if (!jar.get(baronChildCookie)?.value) redirect("/student/who");
    const child = await getActiveBaronChild();
    return <BaronHomeView child={child} />;
  }

  if (session.classTier === "EARL") return <EarlOverview />;
  return <ViscountOverview user={session} />;
};

export default StudentDashboardPage;

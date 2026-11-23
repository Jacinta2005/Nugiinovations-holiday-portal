import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BaronWelcomeBackView } from "@/components/baron/BaronScreens";
import { requireRole } from "@/lib/portal/get-session";
import { baronChildCookie, getActiveBaronChild } from "@/lib/portal/baron-session";
import { UserType } from "@/lib/types/users";

const WelcomeBackPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student");
  const jar = await cookies();
  if (!jar.get(baronChildCookie)?.value) redirect("/student/who");
  const child = await getActiveBaronChild();
  return <BaronWelcomeBackView child={child} />;
};

export default WelcomeBackPage;

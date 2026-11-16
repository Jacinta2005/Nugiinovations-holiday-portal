import { redirect } from "next/navigation";
import { BaronWelcomeBackView } from "@/components/baron/BaronScreens";
import { requireRole } from "@/lib/portal/get-session";
import { getActiveBaronChild } from "@/lib/portal/baron-session";
import { UserType } from "@/lib/types/users";

const WelcomeBackPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student");
  const child = await getActiveBaronChild();
  return <BaronWelcomeBackView child={child} />;
};

export default WelcomeBackPage;

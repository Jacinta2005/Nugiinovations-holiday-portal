import { redirect } from "next/navigation";
import { BaronSettingsView } from "@/components/baron/BaronScreens";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const SettingsPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student/profile");
  return <BaronSettingsView />;
};

export default SettingsPage;

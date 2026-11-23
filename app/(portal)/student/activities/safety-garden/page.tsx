import { redirect } from "next/navigation";
import { SafetyGardenScreen } from "@/components/baron/BaronWorldActivities";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const Page = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student");
  return <SafetyGardenScreen />;
};

export default Page;

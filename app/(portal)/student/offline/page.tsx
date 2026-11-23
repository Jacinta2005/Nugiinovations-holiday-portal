import { redirect } from "next/navigation";
import { BaronOfflineView } from "@/components/baron/BaronScreens";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const OfflinePage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student");
  return <BaronOfflineView />;
};

export default OfflinePage;

import { redirect } from "next/navigation";
import { MyAdventureView } from "@/components/baron/WhoPlayingView";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const AdventurePage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student");
  return <MyAdventureView />;
};

export default AdventurePage;

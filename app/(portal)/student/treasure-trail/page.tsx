import { redirect } from "next/navigation";
import { TreasureTrailView } from "@/components/baron/BaronScreens";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const TreasureTrailPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student");
  return <TreasureTrailView />;
};

export default TreasureTrailPage;

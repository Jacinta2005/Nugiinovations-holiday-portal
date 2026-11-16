import { redirect } from "next/navigation";
import { GrowingGardenView } from "@/components/baron/BaronScreens";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const TogetherPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student");
  return <GrowingGardenView />;
};

export default TogetherPage;

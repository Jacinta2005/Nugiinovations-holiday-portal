import { redirect } from "next/navigation";
import { MeetTheComputerView } from "@/components/baron/BaronScreens";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const HelloComputerPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student/lessons");
  return <MeetTheComputerView />;
};

export default HelloComputerPage;

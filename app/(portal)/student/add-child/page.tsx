import { redirect } from "next/navigation";
import { BaronAddChildView } from "@/components/baron/BaronScreens";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const AddChildPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student");
  return <BaronAddChildView />;
};

export default AddChildPage;

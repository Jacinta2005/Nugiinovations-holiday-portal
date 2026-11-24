import { redirect } from "next/navigation";
import { PictureWordsView } from "@/components/baron/BaronScreens";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const PictureWordsPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student");
  return <PictureWordsView />;
};

export default PictureWordsPage;

import { redirect } from "next/navigation";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const WordWallPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student");
  redirect("/student/picture-words");
};

export default WordWallPage;

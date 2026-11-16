import { redirect } from "next/navigation";
import { ClassPreview } from "@/components/portal/ClassPreview";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const LessonsPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier === "BARON") redirect("/student/lessons/hello-computer");
  if (session.classTier !== "VISCOUNT") return <ClassPreview tier={session.classTier} />;
  redirect("/student/lessons/24");
};

export default LessonsPage;

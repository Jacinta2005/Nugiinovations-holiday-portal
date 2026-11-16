import { redirect } from "next/navigation";
import { ClassPreview } from "@/components/portal/ClassPreview";
import { LearningView } from "@/components/portal/LearningView";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const LearningPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier === "BARON") redirect("/student/map");
  if (session.classTier !== "VISCOUNT") return <ClassPreview tier={session.classTier} />;
  return <LearningView />;
};

export default LearningPage;

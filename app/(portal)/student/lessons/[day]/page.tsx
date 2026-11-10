import { notFound } from "next/navigation";
import { ClassPreview } from "@/components/portal/ClassPreview";
import { LessonView } from "@/components/portal/LessonView";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const LessonPage = async ({ params }: { params: Promise<{ day: string }> }) => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "VISCOUNT") return <ClassPreview tier={session.classTier} />;
  const { day } = await params;
  const value = Number(day);
  if (!Number.isInteger(value) || value < 1 || value > 365) notFound();
  return <LessonView day={value} />;
};

export default LessonPage;

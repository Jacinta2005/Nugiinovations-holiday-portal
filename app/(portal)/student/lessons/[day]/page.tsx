import { BaronLesson } from "@/app/baron/lesson";
import { EarlLesson } from "@/app/earl/lesson";
import { ViscountLesson } from "@/app/viscount/lesson";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const LessonPage = async ({ params }: { params: Promise<{ day: string }> }) => {
  const session = await requireRole(UserType.STUDENT);
  const { day } = await params;
  if (session.classTier === "BARON") return <BaronLesson />;
  if (session.classTier === "EARL") return <EarlLesson />;
  return <ViscountLesson day={day} />;
};

export default LessonPage;

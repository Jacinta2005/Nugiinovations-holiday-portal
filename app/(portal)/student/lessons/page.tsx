import { redirect } from "next/navigation";
import { EarlDailyLessons } from "@/app/earl/daily-lessons";
import { ViscountDailyLessons } from "@/app/viscount/daily-lessons";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const LessonsPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier === "BARON") redirect("/student/lessons/hello-computer");
  if (session.classTier === "EARL") return <EarlDailyLessons />;
  return <ViscountDailyLessons />;
};

export default LessonsPage;

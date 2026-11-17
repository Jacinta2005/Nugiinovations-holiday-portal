import { BaronDailyLessons } from "@/app/baron/daily-lessons";
import { EarlDailyLessons } from "@/app/earl/daily-lessons";
import { ViscountDailyLessons } from "@/app/viscount/daily-lessons";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const LessonsPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier === "BARON") return <BaronDailyLessons />;
  if (session.classTier === "EARL") return <EarlDailyLessons />;
  return <ViscountDailyLessons />;
};

export default LessonsPage;

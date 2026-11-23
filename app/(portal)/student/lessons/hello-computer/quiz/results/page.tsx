import { redirect } from "next/navigation";
import { BaronQuizResultsView } from "@/components/baron/BaronScreens";
import { requireRole } from "@/lib/portal/get-session";
import { getActiveBaronChild } from "@/lib/portal/baron-session";
import { UserType } from "@/lib/types/users";

const QuizResultsPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student");
  const child = await getActiveBaronChild();
  return <BaronQuizResultsView child={child} />;
};

export default QuizResultsPage;

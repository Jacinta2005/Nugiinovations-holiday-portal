import { BaronQuizResults } from "@/app/baron/quiz-results";
import { EarlQuizResults } from "@/app/earl/quiz-results";
import { ViscountQuizResults } from "@/app/viscount/quiz-results";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const QuizResultsPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier === "BARON") return <BaronQuizResults />;
  if (session.classTier === "EARL") return <EarlQuizResults />;
  return <ViscountQuizResults />;
};

export default QuizResultsPage;

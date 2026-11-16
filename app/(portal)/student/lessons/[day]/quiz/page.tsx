import { BaronQuiz } from "@/app/baron/quiz";
import { EarlQuiz } from "@/app/earl/quiz";
import { ViscountQuiz } from "@/app/viscount/quiz";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const QuizPage = async ({ params }: { params: Promise<{ day: string }> }) => {
  const session = await requireRole(UserType.STUDENT);
  const { day } = await params;
  if (session.classTier === "BARON") return <BaronQuiz />;
  if (session.classTier === "EARL") return <EarlQuiz />;
  return <ViscountQuiz day={day} />;
};

export default QuizPage;

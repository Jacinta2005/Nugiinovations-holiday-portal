import { notFound } from "next/navigation";
import { ClassPreview } from "@/components/portal/ClassPreview";
import { QuizView } from "@/components/portal/QuizView";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const QuizPage = async ({ params }: { params: Promise<{ day: string }> }) => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "VISCOUNT") return <ClassPreview tier={session.classTier} />;
  const { day } = await params;
  if (day !== "24") {
    if (Number.isNaN(Number(day))) notFound();
    return (
      <EmptyState
        title="This quiz opens with its lesson"
        body="Day 24 has the five-question shortcut quiz. Other days will add their own questions as the year continues."
        action={<Button href="/student/lessons/24/quiz">Go to Day 24 quiz</Button>}
      />
    );
  }
  return <QuizView />;
};

export default QuizPage;

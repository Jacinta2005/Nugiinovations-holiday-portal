import { ClassPreview } from "@/components/portal/ClassPreview";
import { QuizResultsView } from "@/components/portal/QuizResultsView";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const QuizResultsPage = async ({ params }: { params: Promise<{ day: string }> }) => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "VISCOUNT") return <ClassPreview tier={session.classTier} />;
  const { day } = await params;
  if (day !== "24") return <QuizResultsView />;
  return <QuizResultsView />;
};

export default QuizResultsPage;

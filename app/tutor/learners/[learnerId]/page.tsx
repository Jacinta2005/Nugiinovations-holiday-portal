import { notFound, redirect } from "next/navigation";
import { LearnerDetail } from "@/components/portal/TutorViews";
import { findLearner } from "@/lib/portal/content";
import { requireRole } from "@/lib/portal/get-session";
import { tutorCanSeeClass } from "@/lib/portal/session";
import { UserType } from "@/lib/types/users";

const LearnerPage = async ({ params }: { params: Promise<{ learnerId: string }> }) => {
  const session = await requireRole(UserType.TUTOR);
  if (!tutorCanSeeClass(session.assignedClasses, "VISCOUNT")) redirect("/tutor");
  const { learnerId } = await params;
  const learner = findLearner(learnerId);
  if (!learner) notFound();
  return <LearnerDetail learner={learner} />;
};

export default LearnerPage;

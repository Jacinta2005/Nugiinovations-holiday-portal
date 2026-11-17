import { TutorLearners } from "@/components/portal/TutorViews";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const LearnersPage = async () => {
  const session = await requireRole(UserType.TUTOR);
  return <TutorLearners user={session} />;
};

export default LearnersPage;

import { TutorOverview } from "@/components/portal/TutorViews";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const TutorHomePage = async () => {
  const session = await requireRole(UserType.TUTOR);
  return <TutorOverview user={session} />;
};

export default TutorHomePage;

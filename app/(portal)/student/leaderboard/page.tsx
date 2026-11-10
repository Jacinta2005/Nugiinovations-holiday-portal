import { ClassPreview } from "@/components/portal/ClassPreview";
import { LeaderboardView } from "@/components/portal/LeaderboardView";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const LeaderboardPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "VISCOUNT") return <ClassPreview tier={session.classTier} />;
  return <LeaderboardView />;
};

export default LeaderboardPage;

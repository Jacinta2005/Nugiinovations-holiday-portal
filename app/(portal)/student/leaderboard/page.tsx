import { BaronLeaderboard } from "@/app/baron/leaderboard";
import { EarlLeaderboard } from "@/app/earl/leaderboard";
import { ViscountLeaderboard } from "@/app/viscount/leaderboard";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const LeaderboardPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier === "BARON") return <BaronLeaderboard />;
  if (session.classTier === "EARL") return <EarlLeaderboard />;
  return <ViscountLeaderboard />;
};

export default LeaderboardPage;

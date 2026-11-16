import { BaronMyLearning } from "@/app/baron/mylearning";
import { EarlMyLearning } from "@/app/earl/mylearning";
import { ViscountMyLearning } from "@/app/viscount/mylearning";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const LearningPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier === "BARON") return <BaronMyLearning />;
  if (session.classTier === "EARL") return <EarlMyLearning />;
  return <ViscountMyLearning />;
};

export default LearningPage;

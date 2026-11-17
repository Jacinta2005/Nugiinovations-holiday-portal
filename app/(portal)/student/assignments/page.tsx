import { BaronAssignments } from "@/app/baron/assignments";
import { EarlAssignments } from "@/app/earl/assignments";
import { ViscountAssignments } from "@/app/viscount/assignments";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const AssignmentsPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier === "BARON") return <BaronAssignments />;
  if (session.classTier === "EARL") return <EarlAssignments />;
  return <ViscountAssignments />;
};

export default AssignmentsPage;

import { redirect } from "next/navigation";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

/** Growing garden was removed — keep the route as a soft redirect. */
const TogetherPage = async () => {
  await requireRole(UserType.STUDENT);
  redirect("/student");
};

export default TogetherPage;

import { redirect } from "next/navigation";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

/** Who's playing was removed — keep the route as a soft redirect. */
const WhoPlayingPage = async () => {
  await requireRole(UserType.STUDENT);
  redirect("/student");
};

export default WhoPlayingPage;

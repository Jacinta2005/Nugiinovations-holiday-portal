import { redirect } from "next/navigation";
import { WhoPlayingView } from "@/components/baron/WhoPlayingView";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const WhoPlayingPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student");
  return <WhoPlayingView />;
};

export default WhoPlayingPage;

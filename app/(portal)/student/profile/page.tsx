import { redirect } from "next/navigation";
import { ProfileView } from "@/components/portal/ProfileView";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const ProfilePage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier === "BARON") redirect("/student/settings");
  return <ProfileView user={session} />;
};

export default ProfilePage;

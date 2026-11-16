import { BaronProfile } from "@/app/baron/profile";
import { EarlProfile } from "@/app/earl/profile";
import { ViscountProfile } from "@/app/viscount/profile";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const ProfilePage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier === "BARON") return <BaronProfile />;
  if (session.classTier === "EARL") return <EarlProfile />;
  return <ViscountProfile user={session} />;
};

export default ProfilePage;

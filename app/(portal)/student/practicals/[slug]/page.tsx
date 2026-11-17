import { BaronPractical } from "@/app/baron/practical";
import { EarlPractical } from "@/app/earl/practical";
import { ViscountPractical } from "@/app/viscount/practical";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const PracticalPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const session = await requireRole(UserType.STUDENT);
  const { slug } = await params;
  if (session.classTier === "BARON") return <BaronPractical />;
  if (session.classTier === "EARL") return <EarlPractical />;
  return <ViscountPractical slug={slug} />;
};

export default PracticalPage;

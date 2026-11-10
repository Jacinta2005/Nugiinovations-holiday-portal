import { notFound } from "next/navigation";
import { ClassPreview } from "@/components/portal/ClassPreview";
import { PracticalView } from "@/components/portal/PracticalView";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const practicals = new Set(["number-guessing", "treasure-hunt"]);

const PracticalPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "VISCOUNT") return <ClassPreview tier={session.classTier} />;
  const { slug } = await params;
  if (!practicals.has(slug)) notFound();
  return <PracticalView slug={slug} />;
};

export default PracticalPage;

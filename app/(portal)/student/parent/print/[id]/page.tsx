import { redirect } from "next/navigation";
import { BaronPrintableView } from "@/components/baron/BaronPrintableView";
import { baronPrintables } from "@/lib/portal/baron-content";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const ParentPrintPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student");
  const { id } = await params;
  if (!baronPrintables.some((p) => p.id === id)) redirect("/student/parent");
  return <BaronPrintableView id={id} />;
};

export default ParentPrintPage;

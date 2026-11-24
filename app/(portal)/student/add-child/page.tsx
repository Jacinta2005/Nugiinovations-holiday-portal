import { Suspense } from "react";
import { redirect } from "next/navigation";
import { BaronAddChildView } from "@/components/baron/BaronScreens";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const AddChildPage = async () => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student");
  return (
    <Suspense fallback={<div className="p-6 text-center font-black">Loading…</div>}>
      <BaronAddChildView />
    </Suspense>
  );
};

export default AddChildPage;

import { redirect } from "next/navigation";
import { requireRole } from "@/lib/portal/get-session";
import { tutorCanSeeClass } from "@/lib/portal/session";
import { UserType } from "@/lib/types/users";

const ReviewsPage = async () => {
  const session = await requireRole(UserType.TUTOR);
  if (!tutorCanSeeClass(session.assignedClasses, "VISCOUNT")) redirect("/tutor");
  redirect("/tutor/reviews/holiday-story");
};

export default ReviewsPage;

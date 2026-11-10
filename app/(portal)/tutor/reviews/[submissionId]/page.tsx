import { notFound } from "next/navigation";
import { AssignmentReview } from "@/components/portal/TutorViews";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const ReviewPage = async ({ params }: { params: Promise<{ submissionId: string }> }) => {
  const session = await requireRole(UserType.TUTOR);
  const { submissionId } = await params;
  if (submissionId !== "holiday-story") notFound();
  return <AssignmentReview user={session} />;
};

export default ReviewPage;

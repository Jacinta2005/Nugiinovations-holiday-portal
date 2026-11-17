import { AppShell } from "@/components/portal/AppShell";
import { requireRole } from "@/lib/portal/get-session";
import { tutorMobileNav, tutorNav } from "@/lib/portal/navigation";
import { UserType } from "@/lib/types/users";

const TutorLayout = async ({ children }: { children: React.ReactNode }) => {
  const session = await requireRole(UserType.TUTOR);
  return (
    <AppShell user={session} nav={tutorNav} mobileNav={tutorMobileNav} portalLabel="Student Holiday Lesson Portal / Tutor">
      {children}
    </AppShell>
  );
};

export default TutorLayout;

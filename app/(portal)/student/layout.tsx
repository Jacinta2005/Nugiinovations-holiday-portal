import { AppShell } from "@/components/portal/AppShell";
import { BaronProviders } from "@/components/baron/BaronProviders";
import { LearningProvider } from "@/components/portal/LearningState";
import { requireRole } from "@/lib/portal/get-session";
import { getActiveBaronChild } from "@/lib/portal/baron-session";
import { studentMobileNav, studentMoreNav, studentNav } from "@/lib/portal/navigation";
import { UserType } from "@/lib/types/users";

const StudentLayout = async ({ children }: { children: React.ReactNode }) => {
  const session = await requireRole(UserType.STUDENT);

  if (session.classTier === "BARON") {
    const child = await getActiveBaronChild();
    return (
      <BaronProviders user={session} child={child}>
        {children}
      </BaronProviders>
    );
  }

  return (
    <LearningProvider>
      <AppShell
        user={session}
        nav={studentNav}
        mobileNav={studentMobileNav}
        moreNav={studentMoreNav}
        portalLabel="Student Holiday Lesson Portal"
      >
        {children}
      </AppShell>
    </LearningProvider>
  );
};

export default StudentLayout;

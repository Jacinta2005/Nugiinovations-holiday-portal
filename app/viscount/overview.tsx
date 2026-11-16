import { DashboardView } from "@/components/portal/DashboardView";
import { PageBody, PageWrapper } from "@/components/portal/PageFrame";
import type { SessionUser } from "@/lib/portal/session";

export const ViscountOverview = ({ user }: { user: SessionUser }) => (
  <PageWrapper>
    <PageBody>
      <DashboardView user={user} />
    </PageBody>
  </PageWrapper>
);

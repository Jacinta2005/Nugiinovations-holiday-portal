import {EarlDashboard} from "@/app/earl/dashboard";
// import { DashboardView } from "@/components/portal/DashboardView";
import { PageBody, PageWrapper } from "@/components/portal/PageFrame";
import type { SessionUser } from "@/lib/portal/session";

export const EarlOverview = ({ user }: { user: SessionUser }) => (
  <PageWrapper>
    <PageBody>
      <EarlDashboard user={user} />
    </PageBody>
  </PageWrapper>
);
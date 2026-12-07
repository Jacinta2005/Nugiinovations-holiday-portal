import EarlDashboardContent from "@/components/earl/EarlDashboardPage";
import { PageBody, PageWrapper } from "@/components/portal/PageFrame";
import type { SessionUser } from "@/lib/portal/session";

export const EarlDashboard = ({ user }: { user: SessionUser }) => {
  return (
    <PageWrapper>
      <PageBody>
        <EarlDashboardContent />
      </PageBody>
    </PageWrapper>
  );
};

export default EarlDashboard;
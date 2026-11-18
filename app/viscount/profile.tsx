import { ProfileView } from "@/components/portal/ProfileView";
import { PageBody, PageWrapper } from "@/components/portal/PageFrame";
import type { SessionUser } from "@/lib/portal/session";

export const ViscountProfile = ({ user }: { user: SessionUser }) => (
  <PageWrapper>
    <PageBody>
      <ProfileView user={user} />
    </PageBody>
  </PageWrapper>
);

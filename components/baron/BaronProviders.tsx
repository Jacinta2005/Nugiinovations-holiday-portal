"use client";

import { BaronFamilyProvider } from "@/components/baron/BaronFamilyState";
import { BaronLearningProvider } from "@/components/baron/BaronLearningState";
import { BaronShell } from "@/components/baron/BaronShell";
import type { BaronChild } from "@/lib/portal/baron-content";
import type { SessionUser } from "@/lib/portal/session";

export const BaronProviders = ({
  user,
  child,
  children,
}: {
  user: SessionUser;
  child: BaronChild;
  children: React.ReactNode;
}) => (
  <BaronFamilyProvider>
    <BaronLearningProvider childId={child.id}>
      <BaronShell user={user} child={child}>
        {children}
      </BaronShell>
    </BaronLearningProvider>
  </BaronFamilyProvider>
);

import "server-only";

import { UserType } from "@/lib/types/users";
import { type ClassTier, type SessionUser } from "@/lib/portal/session";

type DemoAccount = SessionUser & { password: string };

const accounts: DemoAccount[] = [
  {
    id: "student-amara",
    name: "Amara Okafor",
    username: "amara.okafor",
    password: "holiday",
    role: UserType.STUDENT,
    classTier: "VISCOUNT",
    initials: "AO",
    assignedClasses: ["VISCOUNT"],
  },
  {
    id: "student-baron",
    name: "Tomi Ade",
    username: "tomi.ade",
    password: "holiday",
    role: UserType.STUDENT,
    classTier: "BARON",
    initials: "TA",
    assignedClasses: ["BARON"],
  },
  {
    id: "student-earl",
    name: "Ife Bello",
    username: "ife.bello",
    password: "holiday",
    role: UserType.STUDENT,
    classTier: "EARL",
    initials: "IB",
    assignedClasses: ["EARL"],
  },
  {
    id: "tutor-adebayo",
    name: "Ms. Adebayo",
    username: "ms.adebayo",
    password: "holiday",
    role: UserType.TUTOR,
    classTier: "VISCOUNT",
    initials: "MA",
    assignedClasses: ["VISCOUNT"],
  },
];

export const authenticate = (username: string, password: string) => {
  const account = accounts.find(
    (item) => item.username.toLowerCase() === username.trim().toLowerCase() && item.password === password,
  );
  if (!account) return null;
  const session: SessionUser = {
    id: account.id,
    name: account.name,
    username: account.username,
    role: account.role,
    classTier: account.classTier,
    initials: account.initials,
    assignedClasses: account.assignedClasses,
  };
  return session;
};

export const classOptions: { label: string; value: ClassTier }[] = [
  { label: "Baron Class · Ages 3–7", value: "BARON" },
  { label: "Viscount Class · Ages 8–11", value: "VISCOUNT" },
  { label: "Earl Class · Ages 11–15", value: "EARL" },
];

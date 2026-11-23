import { UserType } from "@/lib/types/users";

export type ClassTier = "BARON" | "VISCOUNT" | "EARL";

export type SessionUser = {
  id: string;
  name: string;
  username: string;
  role: UserType;
  classTier: ClassTier;
  initials: string;
  assignedClasses: ClassTier[];
};

export const classProfiles: Record<
  ClassTier,
  { label: string; ages: string; agesLabel: string; summary: string }
> = {
  BARON: {
    label: "Baron Class",
    ages: "3–7",
    agesLabel: "Ages 3–7",
    summary: "Shorter steps, bigger type and more pictures for the youngest learners.",
  },
  VISCOUNT: {
    label: "Viscount Class",
    ages: "8–11",
    agesLabel: "Ages 8–11",
    summary: "A little learning, one small step at a time.",
  },
  EARL: {
    label: "Earl Class",
    ages: "11–15",
    agesLabel: "Ages 11–15",
    summary: "The same portal, with a more independent pace.",
  },
};

export const homeForRole = (role: UserType) => {
  if (role === UserType.TUTOR) return "/tutor";
  if (role === UserType.ADMIN) return "/admin";
  return "/student";
};

/** Post-login home, including Baron child picker. */
export const homeForSession = (session: SessionUser) => {
  if (session.role === UserType.STUDENT && session.classTier === "BARON") {
    return "/student/who";
  }
  return homeForRole(session.role);
};

export const canAccessPath = (role: UserType, pathname: string) => {
  if (pathname.startsWith("/student")) return role === UserType.STUDENT;
  if (pathname.startsWith("/tutor")) return role === UserType.TUTOR;
  if (pathname.startsWith("/admin") || pathname.startsWith("/dashboard")) {
    return role === UserType.ADMIN;
  }
  return true;
};

export const tutorCanSeeClass = (assigned: ClassTier[], tier: ClassTier) =>
  assigned.includes(tier);

export const parseSession = (value?: string): SessionUser | null => {
  if (!value) return null;
  try {
    const raw = value.includes("%") ? decodeURIComponent(value) : value;
    const parsed = JSON.parse(raw) as SessionUser;
    if (!parsed?.id || !parsed.role || !parsed.classTier) return null;
    return { ...parsed, assignedClasses: parsed.assignedClasses || [parsed.classTier] };
  } catch {
    return null;
  }
};

export const serializeSession = (session: SessionUser) => JSON.stringify(session);

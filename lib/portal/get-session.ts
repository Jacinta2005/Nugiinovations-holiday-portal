import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { UserType } from "@/lib/types/users";
import { parseSession, type SessionUser } from "@/lib/portal/session";

const cookieName = "portal_session";

export const sessionCookie = cookieName;

export const getSession = async (): Promise<SessionUser | null> => {
  const jar = await cookies();
  return parseSession(jar.get(cookieName)?.value);
};

export const requireRole = async (role: UserType) => {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role !== role) redirect(session.role === UserType.TUTOR ? "/tutor" : session.role === UserType.ADMIN ? "/admin" : "/student");
  return session;
};

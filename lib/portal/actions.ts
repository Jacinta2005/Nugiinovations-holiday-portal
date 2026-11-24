"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { authenticate } from "@/lib/portal/accounts";
import { sessionCookie } from "@/lib/portal/get-session";
import { classProfiles, homeForRole, serializeSession, type ClassTier } from "@/lib/portal/session";

export type SignInState = { error: string };

export const signIn = async (_prev: SignInState, formData: FormData): Promise<SignInState> => {
  const username = String(formData.get("username") || "");
  const password = String(formData.get("password") || "");
  if (!username.trim() || !password) {
    return { error: "Please add your username and password." };
  }
  const session = authenticate(username, password);
  if (!session) {
    return {
      error: "Please check your password. That password doesn't look right. Try again or ask your tutor for help.",
    };
  }
  const selected = String(formData.get("classTier") || "") as ClassTier;
  if ((selected === "BARON" || selected === "VISCOUNT" || selected === "EARL") && session.classTier !== selected) {
    const chosen = classProfiles[selected].label;
    const actual = classProfiles[session.classTier].label;
    return {
      error: `This sign-in is for ${chosen}. Your account is ${actual}. Go back to all classes and choose ${actual}.`,
    };
  }
  const jar = await cookies();
  jar.set(sessionCookie, serializeSession(session), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
  redirect(homeForRole(session.role));
};

export const signOut = async () => {
  const jar = await cookies();
  jar.delete(sessionCookie);
  redirect("/login");
};

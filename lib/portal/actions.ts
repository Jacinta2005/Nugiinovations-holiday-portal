"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { authenticate } from "@/lib/portal/accounts";
import { sessionCookie } from "@/lib/portal/get-session";
import { classProfiles, homeForSession, serializeSession, type ClassTier } from "@/lib/portal/session";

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
  // "Keep me signed in" ticked: stay signed in for 14 days. Unticked: signed out when the browser closes.
  const remember = formData.get("remember") === "on";
  const jar = await cookies();
  jar.set(sessionCookie, serializeSession(session), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    ...(remember ? { maxAge: 60 * 60 * 24 * 14 } : {}),
  });
  redirect(homeForSession(session));
};

export const signOut = async () => {
  const { baronChildCookie } = await import("@/lib/portal/baron-session");
  const jar = await cookies();
  jar.delete(sessionCookie);
  jar.delete(baronChildCookie);
  redirect("/login");
};

export const selectBaronChild = async (childId: string) => {
  const { baronChildCookie } = await import("@/lib/portal/baron-session");
  const jar = await cookies();
  jar.set(baronChildCookie, childId, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
  // Returning session greeting before home / lesson
  redirect("/student/welcome-back");
};

/** Clears the active Baron child cookie after remove/edit flows. */
export const clearBaronChild = async () => {
  const { baronChildCookie } = await import("@/lib/portal/baron-session");
  const jar = await cookies();
  jar.delete(baronChildCookie);
};

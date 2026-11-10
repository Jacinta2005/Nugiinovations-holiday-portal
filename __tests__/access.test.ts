import { describe, expect, it } from "vitest";
import { UserType } from "@/lib/types/users";
import { canAccessPath, homeForRole, tutorCanSeeClass } from "@/lib/portal/session";

describe("role access", () => {
  it("sends each role to its own home", () => {
    expect(homeForRole(UserType.STUDENT)).toBe("/student");
    expect(homeForRole(UserType.TUTOR)).toBe("/tutor");
    expect(homeForRole(UserType.ADMIN)).toBe("/admin");
  });

  it("keeps students out of tutor and admin routes", () => {
    expect(canAccessPath(UserType.STUDENT, "/student/learning")).toBe(true);
    expect(canAccessPath(UserType.STUDENT, "/tutor")).toBe(false);
    expect(canAccessPath(UserType.STUDENT, "/admin")).toBe(false);
  });

  it("limits a tutor to assigned classes", () => {
    expect(tutorCanSeeClass(["VISCOUNT"], "VISCOUNT")).toBe(true);
    expect(tutorCanSeeClass(["VISCOUNT"], "EARL")).toBe(false);
  });
});

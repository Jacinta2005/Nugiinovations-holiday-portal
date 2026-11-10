import type { ClassTier } from "@/lib/portal/session";

export type RegisterFieldType = "text" | "email" | "password" | "select";

export type RegisterField = {
  name: string;
  label: string;
  type: RegisterFieldType;
  placeholder?: string;
  required?: boolean;
  options?: { label: string; value: string }[];
};

/** Drop fields in here when registration rules are confirmed. An empty list keeps the page ready without collecting data. */
export const registerFields: RegisterField[] = [];

export const registerRoleOptions = [
  { label: "Student", value: "STUDENT" },
  { label: "Tutor", value: "TUTOR" },
] as const;

export const registerClassOptions: { label: string; value: ClassTier }[] = [
  { label: "Baron Class · Ages 3–7", value: "BARON" },
  { label: "Viscount Class · Ages 8–11", value: "VISCOUNT" },
  { label: "Earl Class · Ages 11–15", value: "EARL" },
];

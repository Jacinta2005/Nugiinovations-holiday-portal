export enum UserType {
  ADMIN = "ADMIN",
  TUTOR = "TUTOR",
  STUDENT = "STUDENT",
}

export interface User {
  id: string;
  email: string;
  phoneNo: string;
  role: UserType;
  isActive: boolean;
  name?: string;
  username?: string;
  classTier?: "BARON" | "VISCOUNT" | "EARL";
  initials?: string;
}
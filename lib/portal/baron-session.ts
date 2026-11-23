import { cookies } from "next/headers";
import { getBaronChild, type BaronChild } from "@/lib/portal/baron-content";

export const baronChildCookie = "baron_child";

export const getActiveBaronChild = async (): Promise<BaronChild> => {
  const jar = await cookies();
  return getBaronChild(jar.get(baronChildCookie)?.value);
};

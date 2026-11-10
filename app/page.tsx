import { redirect } from "next/navigation";
import { getSession } from "@/lib/portal/get-session";
import { homeForRole } from "@/lib/portal/session";

const HomePage = async () => {
  const session = await getSession();
  redirect(session ? homeForRole(session.role) : "/login");
};

export default HomePage;

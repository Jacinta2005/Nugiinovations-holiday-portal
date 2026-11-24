import { redirect } from "next/navigation";
import { getSession } from "@/lib/portal/get-session";
import { homeForSession } from "@/lib/portal/session";

const HomePage = async () => {
  const session = await getSession();
  redirect(session ? homeForSession(session) : "/login");
};

export default HomePage;

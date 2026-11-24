import type { Metadata } from "next";
import { ClassPicker } from "@/components/portal/ClassPicker";

export const metadata: Metadata = {
  title: "Holiday program portal",
};

const LoginPage = () => <ClassPicker />;

export default LoginPage;

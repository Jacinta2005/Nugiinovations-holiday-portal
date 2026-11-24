import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClassSignIn } from "@/components/portal/ClassSignIn";
import { classSignInCopy, tierFromSlug } from "@/lib/portal/class-login";

export const generateMetadata = async ({ params }: { params: Promise<{ class: string }> }): Promise<Metadata> => {
  const { class: slug } = await params;
  const tier = tierFromSlug(slug);
  if (!tier) return { title: "Page not found" };
  return { title: `Sign in · ${classSignInCopy[tier].badge}` };
};

const ClassLoginPage = async ({ params }: { params: Promise<{ class: string }> }) => {
  const { class: slug } = await params;
  const tier = tierFromSlug(slug);
  if (!tier) notFound();
  return <ClassSignIn tier={tier} />;
};

export default ClassLoginPage;

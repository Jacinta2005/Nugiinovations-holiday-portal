import { notFound } from "next/navigation";
import { PracticalView } from "@/components/portal/PracticalView";
import { PageBody, PageWrapper } from "@/components/portal/PageFrame";

const practicals = new Set(["number-guessing", "treasure-hunt"]);

export const ViscountPractical = ({ slug }: { slug: string }) => {
  if (!practicals.has(slug)) notFound();
  return (
    <PageWrapper>
      <PageBody>
        <PracticalView slug={slug} />
      </PageBody>
    </PageWrapper>
  );
};

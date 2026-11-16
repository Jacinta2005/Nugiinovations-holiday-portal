import { notFound } from "next/navigation";
import { LessonView } from "@/components/portal/LessonView";
import { PageBody, PageWrapper } from "@/components/portal/PageFrame";

export const ViscountLesson = ({ day }: { day: string }) => {
  const value = Number(day);
  if (!Number.isInteger(value) || value < 1 || value > 365) notFound();
  return (
    <PageWrapper>
      <PageBody>
        <LessonView day={value} />
      </PageBody>
    </PageWrapper>
  );
};

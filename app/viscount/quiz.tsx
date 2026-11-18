import { notFound } from "next/navigation";
import { QuizView } from "@/components/portal/QuizView";
import { PageBody, PageWrapper } from "@/components/portal/PageFrame";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

export const ViscountQuiz = ({ day }: { day: string }) => {
  if (day !== "24") {
    if (Number.isNaN(Number(day))) notFound();
    return (
      <PageWrapper>
        <PageBody>
          <EmptyState
            title="This quiz opens with its lesson"
            body="Day 24 has the five-question shortcut quiz. Other days will add their own questions as the year continues."
            action={<Button href="/student/lessons/24/quiz">Go to Day 24 quiz</Button>}
          />
        </PageBody>
      </PageWrapper>
    );
  }
  return (
    <PageWrapper>
      <PageBody>
        <QuizView />
      </PageBody>
    </PageWrapper>
  );
};

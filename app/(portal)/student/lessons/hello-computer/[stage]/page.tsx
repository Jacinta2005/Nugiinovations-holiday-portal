import { notFound, redirect } from "next/navigation";
import {
  DrawComputerView,
  StarTimeView,
  TapComputerView,
  YouDidItView,
} from "@/components/baron/BaronScreens";
import { BaronLessonStageView, BaronQuizResultsView } from "@/components/baron/BaronScreens";
import { WatchActivity } from "@/components/baron/BaronActivities";
import { QuizActivity } from "@/components/baron/BaronActivities";
import { BaronPageHeader } from "@/components/baron/BaronControls";
import { helloComputerLesson } from "@/lib/portal/baron-curriculum";
import { requireRole } from "@/lib/portal/get-session";
import { getActiveBaronChild } from "@/lib/portal/baron-session";
import { UserType } from "@/lib/types/users";

const screens: Record<string, "watch" | "tap" | "draw" | "star" | "treasure" | "quiz" | "done" | "legacy"> = {
  watch: "watch",
  "tap-computer": "tap",
  play: "tap",
  "draw-computer": "draw",
  do: "draw",
  "star-time": "star",
  star: "star",
  "treasure-trail": "treasure",
  review: "treasure",
  quiz: "quiz",
  "you-did-it": "done",
  results: "done",
};

const LessonStagePage = async ({ params }: { params: Promise<{ stage: string }> }) => {
  const session = await requireRole(UserType.STUDENT);
  if (session.classTier !== "BARON") redirect("/student/lessons");
  const { stage } = await params;
  const kind = screens[stage];
  if (!kind) notFound();
  const child = await getActiveBaronChild();

  if (kind === "watch") {
    return (
      <div className="flex flex-1 flex-col gap-6">
        <BaronPageHeader
          title="Watch"
          backHref="/student/lessons/hello-computer"
          speakText={helloComputerLesson.stages[0].prompt}
        />
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center">
          <WatchActivity />
        </div>
      </div>
    );
  }
  if (kind === "tap") return <TapComputerView />;
  if (kind === "draw") return <DrawComputerView />;
  if (kind === "star") return <StarTimeView />;
  if (kind === "treasure") redirect("/student/treasure-trail");
  if (kind === "quiz") {
    const quizStage = helloComputerLesson.stages.find((s) => s.id === "quiz");
    return (
      <div className="flex flex-1 flex-col gap-6">
        <BaronPageHeader
          title="Quiz"
          backHref="/student/lessons/hello-computer/star-time"
          speakText={`${quizStage?.prompt ?? "Show what you know."} Listen to each question and pick the best answer.`}
        />
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center">
          <QuizActivity />
        </div>
      </div>
    );
  }
  if (kind === "done") return <YouDidItView child={child} />;
  return <BaronLessonStageView stage="watch" child={child} />;
};

export default LessonStagePage;

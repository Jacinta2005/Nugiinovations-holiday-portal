"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  holidayPreview,
  learners,
  reviewCriteria,
  submissionQueue,
  type Learner,
} from "@/lib/portal/content";
import { classProfiles, tutorCanSeeClass, type ClassTier, type SessionUser } from "@/lib/portal/session";
import { PageIntro, PortalFooter } from "@/components/portal/ClassPreview";
import { Alert } from "@/components/ui/Alert";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, StatCard } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Choice";
import { Input, Select, Textarea } from "@/components/ui/Field";
import { ConfirmDialog } from "@/components/ui/Modal";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { EmptyState } from "@/components/ui/EmptyState";

const nextTone = (next: Learner["next"]) => (next === "Review file" ? "text-primary" : next === "Check in" ? "text-warning" : "text-primary");

export const LearnerTable = ({
  rows,
  query,
  onQuery,
}: {
  rows: Learner[];
  query: string;
  onQuery: (value: string) => void;
}) => (
  <Card>
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <h2 className="font-display text-xl font-semibold">Learner progress</h2>
    </div>
    <div className="mt-4 max-w-sm">
      <Input label="Search learners by name" value={query} onChange={(event) => onQuery(event.target.value)} placeholder="Search learners by name" />
    </div>
    {rows.length === 0 ? (
      <div className="mt-4">
        <EmptyState title="No learners in this class" body="This tutor workspace only lists learners in the classes assigned to you." />
      </div>
    ) : (
      <div className="mt-4 space-y-2">
        <div className="hidden grid-cols-[1.4fr_0.6fr_1.2fr_0.5fr_0.5fr_0.7fr] px-3 text-[11px] tracking-wide text-subtle uppercase lg:grid">
          <span>Learner</span>
          <span>Lessons</span>
          <span>Word progress</span>
          <span>Quiz avg.</span>
          <span>Review files</span>
          <span>Next step</span>
        </div>
        {rows.map((learner) => (
          <div key={learner.id} className="grid gap-2 rounded-2xl bg-[#f7f8fc] px-3 py-3 lg:grid-cols-[1.4fr_0.6fr_1.2fr_0.5fr_0.5fr_0.7fr] lg:items-center">
            <Link href={`/tutor/learners/${learner.id}`} className="flex items-center gap-3 font-semibold">
              <Avatar initials={learner.initials} className="size-8 text-xs" />
              {learner.name}
            </Link>
            <span className="text-sm text-muted">{learner.lessons}</span>
            <span>
              <span className="block text-xs text-muted">{learner.word}</span>
              <span className="mt-1 block max-w-40">
                <ProgressBar value={learner.wordPercent} />
              </span>
            </span>
            <span className="text-sm">{learner.quiz}</span>
            <span className="text-sm">{learner.files}</span>
            <Link href={learner.next === "Review file" ? "/tutor/reviews/holiday-story" : `/tutor/learners/${learner.id}`} className={`text-sm font-semibold ${nextTone(learner.next)}`}>
              {learner.next} →
            </Link>
          </div>
        ))}
      </div>
    )}
    <p className="mt-3 text-xs text-muted">Lesson completion and course progress are current records. Quiz average includes completed quizzes only.</p>
  </Card>
);

export const TutorOverview = ({ user }: { user: SessionUser }) => {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ClassTier>(user.assignedClasses[0] || user.classTier);
  const allowed = user.assignedClasses.includes(selected) ? selected : user.assignedClasses[0];
  const visible = useMemo(() => {
    if (!tutorCanSeeClass(user.assignedClasses, allowed)) return [];
    if (allowed !== "VISCOUNT") return [];
    return learners.filter((learner) => learner.name.toLowerCase().includes(query.trim().toLowerCase()));
  }, [allowed, query, user.assignedClasses]);
  const profile = classProfiles[allowed];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <PageIntro title="A clear view of every little step" subtitle={`${profile.label} · Holiday programme · Tutor overview`} />
        <Select label="Class" value={allowed} onChange={(event) => setSelected(event.target.value as ClassTier)}>
          {user.assignedClasses.map((tier) => (
            <option key={tier} value={tier}>
              {classProfiles[tier].label}
            </option>
          ))}
        </Select>
      </div>
      <p className="mb-4 text-sm text-muted">{visible.length} learners · {profile.agesLabel}</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="active learners" value={String(visible.length)} accent />
        <StatCard label="lessons completed" value="158" accent />
        <StatCard label="class quiz average" value="86%" accent />
        <StatCard label="files awaiting review" value="4" accent />
      </div>
      <div className="mt-4">
        <LearnerTable rows={visible} query={query} onQuery={setQuery} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="font-display text-lg font-semibold">Submission queue</h2>
          <div className="mt-4 space-y-4">
            {allowed === "VISCOUNT"
              ? submissionQueue.map((item) => (
                  <div key={`${item.id}-${item.learner}`} className="flex items-start justify-between gap-3">
                    <span>
                      <span className="block font-semibold">{item.learner}</span>
                      <span className="text-sm text-muted">{item.file}</span>
                    </span>
                    <Link href={item.id === "holiday-story" ? "/tutor/reviews/holiday-story" : `/tutor/learners/${item.learnerId}`} className="text-sm font-semibold text-primary">
                      Review →
                    </Link>
                  </div>
                ))
              : <p className="text-sm text-muted">No submissions for this class.</p>}
          </div>
        </Card>
        <Card>
          <h2 className="font-display text-lg font-semibold">Practicals and milestones</h2>
          <Badge tone="neutral" className="mt-3">
            0 Python practicals awaiting review
          </Badge>
          <p className="mt-3 text-sm leading-6 text-muted">This class is currently building Word skills. Later, track Number Guessing Game and Treasure Hunt submissions here.</p>
          <div className="mt-4 rounded-2xl bg-primary-wash p-4 text-sm">
            <p className="font-semibold text-primary">Next class checkpoint</p>
            <p className="mt-1 text-muted">Week 4 review · Work smarter in Word. Use results to plan a helpful recap, not to rank ability.</p>
          </div>
        </Card>
      </div>
      <PortalFooter />
    </div>
  );
};

export const TutorLearners = ({ user }: { user: SessionUser }) => {
  const [query, setQuery] = useState("");
  const rows = tutorCanSeeClass(user.assignedClasses, "VISCOUNT")
    ? learners.filter((learner) => learner.name.toLowerCase().includes(query.trim().toLowerCase()))
    : [];
  return (
    <div>
      <PageIntro title="Learners" subtitle="Viscount Class · Only the classes assigned to you" />
      <LearnerTable rows={rows} query={query} onQuery={setQuery} />
      <PortalFooter />
    </div>
  );
};

export const LearnerDetail = ({ learner }: { learner: Learner }) => (
  <div>
    <PageIntro title={`${learner.name.split(" ")[0]}'s learning journey`} subtitle={`Learners / ${learner.name} / Viscount Class`} />
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Avatar initials={learner.initials} className="size-14" />
          <div>
            <h2 className="font-display text-2xl font-semibold">{learner.name}</h2>
            <p className="text-sm text-muted">Viscount Class · Current lesson Day 24 · Word shortcut keys</p>
            <Badge tone="success" className="mt-2">{learner.streak}</Badge>
          </div>
        </div>
        <Button href={learner.id === "amara-okafor" ? "/tutor/reviews/holiday-story" : "/tutor/reviews"}>View assignment →</Button>
      </div>
    </Card>
    <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="lessons complete" value={learner.lessons} accent />
      <StatCard label="Word complete" value={learner.word.split("·")[0].trim()} accent />
      <StatCard label="Week 4 quiz average" value={learner.quiz} accent />
      <StatCard label="under review" value={`${learner.files} file`} accent />
    </div>
    <div className="mt-4 grid gap-4 lg:grid-cols-2">
      <Card>
        <h2 className="font-display text-lg font-semibold">Course completion</h2>
        {[
          ["Microsoft Word", "Days 1–77", learner.wordPercent],
          ["Microsoft Excel", "Days 78–147", 0],
          ["Microsoft PowerPoint", "Days 148–210", 0],
          ["Programming and Python", "Days 211–364", 0],
        ].map(([name, days, value]) => (
          <div key={String(name)} className="mt-4">
            <div className="mb-1 flex justify-between text-sm">
              <span className="font-semibold">{name}</span>
              <span className="text-muted">{value}%</span>
            </div>
            <p className="mb-2 text-xs text-muted">{days}</p>
            <ProgressBar value={Number(value)} />
          </div>
        ))}
      </Card>
      <Card>
        <h2 className="font-display text-lg font-semibold">Quiz history</h2>
        <p className="mt-1 text-sm text-muted">Day 24 quiz has not been completed in this record.</p>
        {[
          ["Day 23 · Select and move text", "80%"],
          ["Day 22 · Finding your way around Word", "90%"],
          ["Day 21 · Weekly review", "80%"],
          ["Day 18 · Formatting practice", "60%"],
        ].map(([title, score]) => (
          <div key={title} className="mt-3 flex items-center justify-between rounded-2xl bg-[#f7f8fc] px-4 py-3 text-sm">
            <span>
              <span className="block font-semibold">{title}</span>
              <span className="text-xs text-muted">Completed · Review available</span>
            </span>
            <span className="font-semibold text-primary">{score}</span>
          </div>
        ))}
      </Card>
    </div>
    <Card className="mt-4">
      <h2 className="font-display text-lg font-semibold">Assignment activity</h2>
      <div className="mt-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#f7f8fc] px-4 py-3">
          <span>
            <span className="block font-semibold">My holiday story</span>
            <span className="text-sm text-muted">Microsoft Word · .docx · No due date</span>
          </span>
          <span className="flex items-center gap-2">
            <Badge tone="progress">Under Review</Badge>
            <Button href="/tutor/reviews/holiday-story" variant="secondary" size="sm">Review file</Button>
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#f7f8fc] px-4 py-3">
          <span>
            <span className="block font-semibold">My first Word page</span>
            <span className="text-sm text-muted">Microsoft Word · .docx · Feedback shared</span>
          </span>
          <span className="flex items-center gap-2">
            <Badge tone="success">Reviewed</Badge>
            <Button href="/tutor/reviews/holiday-story" variant="secondary" size="sm">View feedback</Button>
          </span>
        </div>
      </div>
    </Card>
    <div className="mt-4 grid gap-4 lg:grid-cols-2">
      <Card className="bg-primary-wash">
        <p className="font-semibold text-primary">Python practicals · 0 complete</p>
        <p className="mt-2 text-sm text-muted">Number Guessing Game and Treasure Hunt are later-course practicals. No editor activity has been added to this learner&apos;s main record.</p>
      </Card>
      <Alert tone="success" title="Tutor observation">
        {learner.observation}
      </Alert>
    </div>
    <Button href="/tutor/learners" variant="secondary" className="mt-5">
      ← Back to learners
    </Button>
    <PortalFooter />
  </div>
);

export const AssignmentReview = ({ user }: { user: SessionUser }) => {
  const [status, setStatus] = useState("Under Review");
  const [allow, setAllow] = useState(true);
  const [feedback, setFeedback] = useState(
    "Amara, your treasure hunt story is fun to read! Your title is clear and your sentences tell the events in order.\n\nPlease add one short sentence at the end telling me which Word shortcut you used to edit your story. Then save your .docx file and send it again. Great effort!",
  );
  const [confirm, setConfirm] = useState(false);
  const canReview = tutorCanSeeClass(user.assignedClasses, "VISCOUNT");
  if (!canReview) {
    return <EmptyState title="This file is outside your classes" body="Tutors can review work only for the classes assigned to them." />;
  }
  return (
    <div>
      <PageIntro title="Thoughtful feedback makes a difference" subtitle="Assignment review / Amara Okafor / My holiday story" />
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar initials="AO" />
            <span>
              <span className="block font-display text-lg font-semibold">My holiday story · Amara Okafor</span>
              <span className="text-sm text-muted">Viscount Class · Microsoft Word · Week 4 companion task · No due date</span>
            </span>
          </div>
          <Badge tone="progress">{status}</Badge>
        </div>
      </Card>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="font-display text-lg font-semibold">Submitted file</h2>
          <p className="mt-3 font-semibold">amara-holiday-story.docx</p>
          <p className="text-sm text-muted">42 KB · Word document · Submitted for review</p>
          <Button
            variant="secondary"
            className="mt-4"
            onClick={() => toast.message("This demo keeps the story on the page. A live portal would download the .docx file.")}
          >
            Download .docx
          </Button>
        </Card>
        <Card>
          <h2 className="font-display text-lg font-semibold">Assessment criteria</h2>
          <ul className="mt-3 space-y-3 text-sm">
            {reviewCriteria.map((item) => (
              <li key={item.id}>
                <span className="font-semibold">{item.state === "Met" ? "✓" : "○"} {item.label}</span>
                <span className={`mt-1 block text-xs ${item.state === "Met" ? "text-success" : "text-warning"}`}>{item.state}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">Give guidance for the next step rather than a grade alone.</p>
        </Card>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <p className="text-[11px] font-bold tracking-[0.14em] text-subtle">DOCUMENT PREVIEW · PAGE 1 OF 1</p>
          <h2 className="mt-3 font-display text-2xl font-semibold">My holiday adventure</h2>
          <p className="mt-1 text-sm text-muted">By Amara Okafor · Viscount Class</p>
          <div className="mt-4 space-y-3 text-sm leading-6 text-ink">
            {holidayPreview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted">Preview shows the story text. Download the file to check its Word formatting.</p>
        </Card>
        <div className="space-y-4">
          <Card>
            <h2 className="font-display text-lg font-semibold">Feedback for Amara</h2>
            <p className="mt-1 text-sm text-muted">Keep it specific, kind and easy to act on.</p>
            <Textarea className="mt-3" value={feedback} onChange={(event) => setFeedback(event.target.value)} aria-label="Feedback for Amara" />
            <p className="mt-2 text-xs text-muted">Draft · Not yet shared with the learner</p>
          </Card>
          <Card>
            <h2 className="font-display text-lg font-semibold">Review decision</h2>
            <Select label="Marking status" value={status} onChange={(event) => setStatus(event.target.value)}>
              <option>Under Review</option>
              <option>Reviewed</option>
              <option>Returned for changes</option>
            </Select>
            <div className="mt-3">
              <Checkbox checked={allow} onChange={setAllow} label="Allow Amara to resubmit after feedback" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button type="button" onClick={() => toast.success("Feedback saved as a draft.")}>Save feedback</Button>
              <Button type="button" variant="secondary" onClick={() => setConfirm(true)}>Return for changes</Button>
            </div>
          </Card>
        </div>
      </div>
      <Card className="mt-4 bg-primary-wash">
        <p className="font-semibold text-primary">What happens next?</p>
        <p className="mt-1 text-sm text-muted">Saving keeps this feedback as a draft. Returning for changes shares your guidance and lets Amara upload a revised file. Mark Reviewed when the work is ready.</p>
      </Card>
      <Button href="/tutor" variant="secondary" className="mt-4">← Back to submissions</Button>
      <ConfirmDialog
        open={confirm}
        onOpenChange={setConfirm}
        title="Return this for changes?"
        description="Amara will see your feedback and can upload a revised .docx file. The lesson record stays the same."
        confirmLabel="Return for changes"
        onConfirm={() => {
          setStatus("Returned for changes");
          toast.success("Feedback returned. Amara can send a revised file.");
        }}
      />
      <PortalFooter />
    </div>
  );
};

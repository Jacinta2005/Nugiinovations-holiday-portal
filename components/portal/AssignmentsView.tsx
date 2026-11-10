"use client";

import { useState } from "react";
import Link from "next/link";
import { assignments } from "@/lib/portal/content";
import { PageIntro, PortalFooter } from "@/components/portal/ClassPreview";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";

const toneFor = (status: string) => {
  if (status === "under-review") return "progress" as const;
  if (status === "reviewed" || status === "submitted") return "success" as const;
  return "neutral" as const;
};

const labelFor = (status: string) => {
  if (status === "under-review") return "Under Review";
  if (status === "not-started") return "Not Started";
  if (status === "submitted") return "Submitted";
  return "Reviewed";
};

export const AssignmentsView = () => {
  const [tab, setTab] = useState("office");
  const office = assignments.filter((item) => item.kind === "office");
  const python = assignments.filter((item) => item.kind === "python");
  const featured = office[0];
  const more = office.slice(1);

  return (
    <div>
      <PageIntro title="Your work, all in one place" subtitle="Share your Office files and build Python practicals in your browser." />
      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "office", label: `Office files · ${office.length}` },
          { id: "python", label: `Python practicals · ${python.length}` },
        ]}
      />

      {tab === "office" ? (
        <>
          <Card className="mt-5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-2xl font-semibold">{featured.title}</h2>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge tone="info">{featured.course}</Badge>
              <Badge tone={toneFor(featured.status)}>{labelFor(featured.status)}</Badge>
            </div>
            <p className="mt-3 text-sm text-muted">{featured.meta}</p>
            <p className="mt-3 text-sm leading-6 text-ink">{featured.brief}</p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl bg-primary-wash p-4 text-sm">
                <p className="font-semibold text-primary">What to submit</p>
                <p className="mt-2 text-muted">{featured.submit}</p>
              </div>
              <div className="rounded-2xl bg-success-soft p-4 text-sm">
                <p className="font-semibold text-success">What your tutor will look for</p>
                <p className="mt-2 text-muted">{featured.lookFor}</p>
              </div>
            </div>
            <div className="mt-4 rounded-2xl bg-[#f7f8fc] px-4 py-8 text-center">
              <p className="font-semibold">{featured.filename}</p>
              <p className="mt-1 text-sm text-muted">Submitted · 42 KB · Your tutor is reviewing this file.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <Button href={`/student/assignments/${featured.id}`} variant="secondary">
                  View submitted file
                </Button>
                <Button variant="muted" disabled>
                  Replace file
                </Button>
              </div>
              <p className="mt-3 text-xs text-muted">Uploads are paused during review. If changes are needed, your tutor can allow a resubmission.</p>
            </div>
          </Card>
          <h2 className="mt-8 font-display text-2xl font-semibold">More Office work to explore</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {more.map((item) => (
              <Card key={item.id}>
                <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                <Badge tone="neutral" className="mt-3">
                  Not Started
                </Badge>
                <p className="mt-3 text-sm text-muted">{item.meta}</p>
                <p className="mt-2 text-sm leading-6">{item.brief}</p>
                <p className="mt-2 text-xs text-muted">Required format: {item.format} · Not yet marked</p>
                <Button href={`/student/assignments/${item.id}`} variant="secondary" className="mt-4">
                  View assignment
                </Button>
              </Card>
            ))}
          </div>
        </>
      ) : (
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {python.map((item) => (
            <Card key={item.id}>
              <h3 className="font-display text-lg font-semibold">{item.title}</h3>
              <Badge tone="neutral" className="mt-3">
                Not Started · Later-course sample
              </Badge>
              <p className="mt-3 text-sm text-muted">{item.meta}</p>
              <p className="mt-2 text-sm leading-6">{item.brief}</p>
              <Button href={`/student/practicals/${item.practical}`} className="mt-4">
                Open practical →
              </Button>
            </Card>
          ))}
        </div>
      )}

      <h2 className={tab === "office" ? "mt-8 font-display text-2xl font-semibold" : "sr-only"}>Python practicals · Build in your browser</h2>
      {tab === "office" ? (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {python.map((item) => (
            <Card key={item.id}>
              <h3 className="font-display text-lg font-semibold">{item.title}</h3>
              <Badge tone="neutral" className="mt-3">
                Not Started · Later-course sample
              </Badge>
              <p className="mt-3 text-sm text-muted">{item.meta}</p>
              <p className="mt-2 text-sm">{item.brief}</p>
              <Button href={`/student/practicals/${item.practical}`} className="mt-4">
                Open practical →
              </Button>
            </Card>
          ))}
        </div>
      ) : null}
      <Link href="/student/assignments/holiday-story" className="sr-only">
        Holiday story
      </Link>
      <PortalFooter />
    </div>
  );
};

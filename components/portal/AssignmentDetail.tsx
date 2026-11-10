"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { Assignment } from "@/lib/portal/content";
import { PageIntro, PortalFooter } from "@/components/portal/ClassPreview";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FileDropzone } from "@/components/ui/FileDropzone";

export const AssignmentDetail = ({ assignment }: { assignment: Assignment }) => {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState(assignment.status);
  const [typeError, setTypeError] = useState("");
  const locked = status === "under-review" || status === "reviewed";

  const choose = (next: File) => {
    const allowed = assignment.format.replace(".", "");
    if (!next.name.toLowerCase().endsWith(assignment.format)) {
      setTypeError(`Please choose a file ending in ${assignment.format}. You can use Save As to change the format.`);
      setFile(null);
      return;
    }
    setTypeError("");
    setFile(next);
    void allowed;
  };

  return (
    <div>
      <PageIntro title={assignment.title} subtitle={`${assignment.course} · ${assignment.meta}`} />
      <Badge tone={locked ? "progress" : status === "submitted" ? "success" : "neutral"}>
        {locked ? "Under Review" : status === "submitted" ? "Submitted" : "Not Started"}
      </Badge>
      <p className="mt-4 max-w-3xl text-sm leading-6 text-muted">{assignment.brief}</p>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <Card className="bg-primary-wash">
          <p className="font-semibold text-primary">What to submit</p>
          <p className="mt-2 text-sm text-muted">{assignment.submit}</p>
        </Card>
        <Card className="bg-success-soft">
          <p className="font-semibold text-success">What your tutor will look for</p>
          <p className="mt-2 text-sm text-muted">{assignment.lookFor}</p>
        </Card>
      </div>
      {locked ? (
        <Card className="mt-4 text-center">
          <p className="font-semibold">{assignment.filename}</p>
          <p className="mt-2 text-sm text-muted">Your tutor is reviewing this file. Uploads stay paused until they ask for a new version.</p>
        </Card>
      ) : (
        <div className="mt-4">
          <FileDropzone accept={assignment.accept} fileName={file?.name} onFile={choose} hint={`Drop a ${assignment.format} file here, or use Choose file.`} />
          {typeError ? (
            <Alert tone="warning" title="File type needs a quick check" className="mt-4">
              {typeError}
            </Alert>
          ) : null}
          <Button
            className="mt-4"
            disabled={!file || status === "submitted"}
            onClick={() => {
              setStatus("submitted");
              toast.success("Your file was submitted. Your tutor can review it.");
            }}
          >
            {status === "submitted" ? "Submitted" : "Submit assignment"}
          </Button>
        </div>
      )}
      <Button href="/student/assignments" variant="secondary" className="mt-6">
        ← Back to assignments
      </Button>
      <PortalFooter />
    </div>
  );
};

"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/Button";

export const FileDropzone = ({
  accept,
  fileName,
  onFile,
  hint,
}: {
  accept: string;
  fileName?: string;
  onFile: (file: File) => void;
  hint: string;
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div className="rounded-card border border-dashed border-primary/40 bg-primary-wash px-6 py-10 text-center">
      <p className="font-display text-lg font-semibold text-ink">{fileName || "Choose your finished file"}</p>
      <p className="mt-2 text-sm text-muted">{hint}</p>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onFile(file);
        }}
      />
      <Button type="button" variant="secondary" className="mt-4" onClick={() => inputRef.current?.click()}>
        {fileName ? "Choose a different file" : "Choose file"}
      </Button>
    </div>
  );
};

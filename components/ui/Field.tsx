"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export const fieldClass =
  "h-12 w-full rounded-control border border-line bg-white px-4 text-sm text-ink outline-none transition placeholder:text-subtle focus:border-primary focus:ring-4 focus:ring-primary/10";

export const FormField = ({
  label,
  hint,
  children,
}: {
  label?: string;
  hint?: string;
  children: React.ReactNode;
}) => (
  <label className="block">
    {label ? <span className="mb-2 block text-sm font-semibold text-ink">{label}</span> : null}
    {children}
    {hint ? <span className="mt-2 block text-xs text-muted">{hint}</span> : null}
  </label>
);

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & { label?: string; hint?: string };

export const Input = ({ label, hint, className, ...props }: InputProps) => (
  <FormField label={label} hint={hint}>
    <input className={cn(fieldClass, className)} {...props} />
  </FormField>
);

type PasswordProps = InputProps & { defaultVisible?: boolean };

export const PasswordInput = ({ label = "Password", hint, className, ...props }: PasswordProps) => {
  const [visible, setVisible] = useState(false);
  return (
    <FormField label={label} hint={hint}>
      <span className="relative block">
        <input type={visible ? "text" : "password"} className={cn(fieldClass, "pr-16", className)} {...props} />
        <button
          type="button"
          className="absolute top-1/2 right-3 -translate-y-1/2 text-sm font-semibold text-primary"
          onClick={() => setVisible((value) => !value)}
        >
          {visible ? "Hide" : "Show"}
        </button>
      </span>
    </FormField>
  );
};

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; hint?: string };

export const Textarea = ({ label, hint, className, ...props }: TextareaProps) => (
  <FormField label={label} hint={hint}>
    <textarea className={cn(fieldClass, "h-auto min-h-32 py-3", className)} {...props} />
  </FormField>
);

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  hint?: string;
};

export const Select = ({ label, hint, className, children, ...props }: SelectProps) => (
  <FormField label={label} hint={hint}>
    <span className="relative block">
      <select className={cn(fieldClass, "appearance-none pr-10", className)} {...props}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" />
    </span>
  </FormField>
);

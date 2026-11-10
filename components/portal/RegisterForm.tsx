"use client";

import Link from "next/link";
import { registerClassOptions, registerFields, registerRoleOptions } from "@/lib/portal/register";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input, PasswordInput, Select } from "@/components/ui/Field";

export const RegisterForm = () => (
  <form
    className="mx-auto w-full max-w-md"
    onSubmit={(event) => {
      event.preventDefault();
    }}
  >
    <p className="text-xs font-bold tracking-[0.14em] text-primary">HOLIDAY PROGRAMME</p>
    <h1 className="mt-3 font-display text-4xl leading-tight font-semibold text-ink">Create an account</h1>
    <p className="mt-3 text-sm leading-6 text-muted">
      Registration details are still being confirmed. This form renders whatever fields are configured, so Student, Tutor, Baron, Viscount and Earl can be added without a new page.
    </p>
    <Alert tone="info" title="Registration opens later" className="mt-5">
      You can sign in with a demo account today. New accounts are not being collected yet.
    </Alert>
    {registerFields.length ? (
      <div className="mt-6 space-y-4">
        {registerFields.map((field) => {
          if (field.type === "select") {
            return (
              <Select key={field.name} label={field.label} name={field.name} required={field.required} defaultValue="">
                <option value="" disabled>
                  Choose one
                </option>
                {field.options?.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
            );
          }
          if (field.type === "password") {
            return <PasswordInput key={field.name} label={field.label} name={field.name} required={field.required} />;
          }
          return (
            <Input
              key={field.name}
              label={field.label}
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              required={field.required}
            />
          );
        })}
        <Button type="submit" full size="lg">
          Continue
        </Button>
      </div>
    ) : (
      <div className="mt-6 space-y-3 text-sm text-muted">
        <p className="font-semibold text-ink">Ready when you are</p>
        <p>Roles: {registerRoleOptions.map((option) => option.label).join(", ")}</p>
        <p>Classes: {registerClassOptions.map((option) => option.label).join(" · ")}</p>
      </div>
    )}
    <Button href="/login" variant="secondary" full className="mt-6">
      Back to sign in
    </Button>
    <Link href="/login" className="sr-only">
      Sign in
    </Link>
  </form>
);

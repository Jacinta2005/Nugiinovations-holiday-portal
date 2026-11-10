"use client";

import { useState } from "react";
import { AuthFrame } from "@/components/portal/AuthFrame";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { PasswordInput } from "@/components/ui/Field";

const ResetPasswordPage = () => {
  const [saved, setSaved] = useState(false);
  return (
    <AuthFrame>
      <form
        className="mx-auto w-full max-w-md"
        onSubmit={(event) => {
          event.preventDefault();
          setSaved(true);
        }}
      >
        <h1 className="font-display text-4xl font-semibold">Choose a new password</h1>
        <p className="mt-3 text-sm leading-6 text-muted">Pick something you can remember and other people cannot guess.</p>
        <div className="mt-6 space-y-4">
          <PasswordInput label="New password" name="password" required />
          <PasswordInput label="Confirm password" name="confirm" required />
        </div>
        {saved ? (
          <Alert tone="success" title="Password noted" className="mt-4">
            This demo does not replace the shared password yet. Sign in with holiday.
          </Alert>
        ) : null}
        <Button type="submit" full size="lg" className="mt-5">
          Save password
        </Button>
        <Button href="/login" variant="secondary" full className="mt-3">
          Back to sign in
        </Button>
      </form>
    </AuthFrame>
  );
};

export default ResetPasswordPage;

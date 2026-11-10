"use client";

import { useState } from "react";
import { AuthFrame } from "@/components/portal/AuthFrame";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Field";

const ForgotPasswordPage = () => {
  const [sent, setSent] = useState(false);
  return (
    <AuthFrame>
      <form
        className="mx-auto w-full max-w-md"
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
      >
        <p className="text-xs font-bold tracking-[0.14em] text-primary">ACCOUNT HELP</p>
        <h1 className="mt-3 font-display text-4xl font-semibold">Forgot password?</h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          Tell us the username on the account. In this demo, your tutor resets the password. The demo password stays holiday.
        </p>
        <div className="mt-6">
          <Input label="Username or email" name="username" defaultValue="amara.okafor" required />
        </div>
        {sent ? (
          <Alert tone="success" title="Your tutor can help from here" className="mt-4">
            No email is sent in this demo. Ask your tutor, or return to sign in with the password holiday.
          </Alert>
        ) : null}
        <Button type="submit" full size="lg" className="mt-5">
          Request help
        </Button>
        <Button href="/login" variant="secondary" full className="mt-3">
          Return to sign in
        </Button>
      </form>
    </AuthFrame>
  );
};

export default ForgotPasswordPage;

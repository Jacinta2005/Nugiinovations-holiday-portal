"use client";

import { useActionState } from "react";
import { ArrowRight } from "lucide-react";
import { signIn, type SignInState } from "@/lib/portal/actions";
import { classSignInCopy } from "@/lib/portal/class-login";
import type { ClassTier } from "@/lib/portal/session";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input, PasswordInput } from "@/components/ui/Field";
import { Spinner } from "@/components/ui/EmptyState";

const initial: SignInState = { error: "" };

const fieldClass = "h-[52px] rounded-2xl border-[#e6e2d8] bg-white px-4 placeholder:text-[#b0b6c4]";

export const LoginForm = ({ tier }: { tier: ClassTier }) => {
  const [state, action, pending] = useActionState(signIn, initial);
  const copy = classSignInCopy[tier];

  return (
    <form action={action} className="w-full max-w-[440px]">
      <input type="hidden" name="classTier" value={tier} />
      <p className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${copy.badgeClass}`}>{copy.badge}</p>
      <h1 className="mt-5 font-display text-4xl leading-[1.05] font-semibold text-ink md:text-5xl">
        {copy.welcome[0]}
        <span className="block">{copy.welcome[1]}</span>
      </h1>
      <p className="mt-4 text-sm text-muted md:text-base">{copy.lead}</p>
      <div className="mt-7 space-y-4">
        <Input
          label="Username or email"
          name="username"
          placeholder="Enter your username or email"
          autoComplete="username"
          className={fieldClass}
        />
        <PasswordInput
          name="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          className={fieldClass}
        />
      </div>
      {state.error ? (
        <Alert tone="warning" title="Please check your sign in" className="mt-4">
          {state.error}
        </Alert>
      ) : null}
      <Button type="submit" full size="lg" className="mt-6 h-[52px] rounded-full text-base" disabled={pending}>
        {pending ? (
          <Spinner label="Signing in" />
        ) : (
          <span className="grid w-full grid-cols-[1fr_auto_1fr] items-center">
            <span />
            <span>Sign in</span>
            <ArrowRight className="size-4 justify-self-end" />
          </span>
        )}
      </Button>
      <p className="mt-4 text-sm text-muted">Need help signing in? Ask your tutor.</p>
    </form>
  );
};

"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signIn, type SignInState } from "@/lib/portal/actions";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input, PasswordInput } from "@/components/ui/Field";
import { Spinner } from "@/components/ui/EmptyState";

const initial: SignInState = { error: "" };

export const LoginForm = () => {
  const [state, action, pending] = useActionState(signIn, initial);
  return (
    <form action={action} className="mx-auto w-full max-w-md">
      <p className="text-xs font-bold tracking-[0.14em] text-primary">VISCOUNT CLASS · AGES 8–11</p>
      <h1 className="mt-3 font-display text-4xl leading-tight font-semibold text-ink md:text-5xl">Student Holiday Lesson Portal</h1>
      <p className="mt-6 font-display text-xl font-semibold">Welcome back, bright mind!</p>
      <p className="mt-2 text-sm leading-6 text-muted">Sign in to pick up where you left off. Your next little win is waiting.</p>
      <div className="mt-6 space-y-4">
        <Input label="Username or email" name="username" defaultValue="amara.okafor" autoComplete="username" />
        <PasswordInput name="password" defaultValue="holiday" autoComplete="current-password" />
      </div>
      <Link href="/forgot-password" className="mt-3 inline-block text-sm font-semibold text-ink">
        Forgot password?
      </Link>
      {state.error ? (
        <Alert tone="warning" title="Please check your password" className="mt-4">
          {state.error}
        </Alert>
      ) : null}
      <Button type="submit" full size="lg" className="mt-5" disabled={pending}>
        {pending ? <Spinner label="Signing in" /> : "Sign in →"}
      </Button>
      <p className="mt-4 text-sm leading-6 text-muted">Having trouble signing in? Ask your tutor for help with your account.</p>
    </form>
  );
};

"use client";

import { useActionState, useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Lock, UserRound } from "lucide-react";
import { signIn, type SignInState } from "@/lib/portal/actions";
import { classSignInCopy } from "@/lib/portal/class-login";
import type { ClassTier } from "@/lib/portal/session";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/EmptyState";

const initial: SignInState = { error: "" };

const fieldClass =
  "h-12 w-full rounded-xl border border-[#e6e2d8] bg-[#fbfaf7] pr-4 pl-12 text-base text-ink sm:text-sm outline-none transition placeholder:text-[#b0b6c4] focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10";

const iconClass = "pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-[#9aa2b4]";

// Colour the closing punctuation ("!" or ".") in gold, like the reference design.
const withGoldEnding = (text: string) => {
  const last = text.slice(-1);
  if (last !== "!" && last !== ".") return text;
  return (
    <>
      {text.slice(0, -1)}
      <span className="text-gold">{last}</span>
    </>
  );
};

export const LoginForm = ({ tier }: { tier: ClassTier }) => {
  const [state, action, pending] = useActionState(signIn, initial);
  const [showPassword, setShowPassword] = useState(false);
  const copy = classSignInCopy[tier];
  const id = useId();

  return (
    <form action={action} className="w-full max-w-[440px]">
      <input type="hidden" name="classTier" value={tier} />

      <p className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${copy.badgeClass}`}>{copy.badge}</p>
      <h1 className="mt-4 font-display text-3xl leading-[1.08] font-semibold text-ink md:text-4xl">
        {copy.welcome[0]}
        <span className="block">{withGoldEnding(copy.welcome[1])}</span>
      </h1>
      <p className="mt-3 text-sm text-muted">{copy.lead}</p>

      <div className="mt-6 rounded-[20px] border border-[#ebe7de] bg-white p-5 shadow-[0_24px_60px_-32px_rgba(19,32,90,0.28)] sm:p-7">
        <h2 className="font-display text-lg font-semibold text-ink">Sign in to your account</h2>
        <p className="mt-1 text-sm text-muted">Enter your registered account details below.</p>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor={`${id}-username`} className="mb-2 block text-sm font-semibold text-ink">
              Username or email
            </label>
            <div className="relative">
              <UserRound className={iconClass} aria-hidden />
              <input
                id={`${id}-username`}
                name="username"
                placeholder="Enter your username or email"
                autoComplete="username"
                className={fieldClass}
              />
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <label htmlFor={`${id}-password`} className="text-sm font-semibold text-ink">
                Password
              </label>
              <Link href="/forgot-password" className="text-sm font-semibold text-primary hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className={iconClass} aria-hidden />
              <input
                id={`${id}-password`}
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                className={`${fieldClass} pr-12`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-[#9aa2b4] hover:text-ink"
              >
                {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
              </button>
            </div>
          </div>
        </div>

        <label className="mt-4 flex w-fit cursor-pointer items-center gap-3 text-sm text-muted">
          <input type="checkbox" name="remember" className="size-[18px] cursor-pointer rounded accent-ink" />
          Keep me signed in
        </label>

        {state.error ? (
          <Alert tone="warning" title="Please check your sign in" className="mt-4">
            {state.error}
          </Alert>
        ) : null}

        <Button
          type="submit"
          full
          size="lg"
          className="mt-5 h-12 rounded-xl text-base shadow-[0_14px_28px_-14px_rgba(245,197,66,0.9)]"
          disabled={pending}
        >
          {pending ? (
            <Spinner label="Signing in" />
          ) : (
            <span className="inline-flex items-center gap-2">
              Sign in
              <ArrowRight className="size-4" />
            </span>
          )}
        </Button>

        <p className="mt-4 text-center text-sm text-muted">
          Need help signing in? <span className="font-semibold text-primary">Ask your tutor.</span>
        </p>
      </div>
    </form>
  );
};

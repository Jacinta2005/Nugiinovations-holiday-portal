import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/portal/Logo";
import { LoginForm } from "@/components/portal/LoginForm";
import { classArtSrc, classSignInCopy } from "@/lib/portal/class-login";
import type { ClassTier } from "@/lib/portal/session";

export const ClassSignIn = ({ tier }: { tier: ClassTier }) => {
  const copy = classSignInCopy[tier];

  return (
    // Desktop: two halves, locked to the screen height so the page never scrolls.
    // Phones and tablets: only the sign-in side, with the logo at the top.
    <div className="grid min-h-screen bg-[#f7f4ee] lg:h-screen lg:grid-cols-2 lg:overflow-hidden">
      <section className="hidden min-h-0 flex-col overflow-hidden bg-ink px-12 py-8 text-white lg:flex">
        <Logo src="/NI.png" className="h-11 px-0" />
        <div className="mt-12 max-w-md">
          <h1 className="font-display text-5xl leading-[1.05] font-semibold">
            {copy.headline[0]}
            <span className="block">{copy.headline[1]}</span>
          </h1>
          <p className="mt-3 text-base text-white/70">{copy.aside}</p>
        </div>
        <div className="flex flex-1 items-center justify-center py-8">
          <div className="grid size-64 place-items-center rounded-full bg-[#182552]">
            <img src={classArtSrc[copy.art]} alt="" className="h-44 w-auto" />
          </div>
        </div>
        <p className="text-base font-semibold text-gold">{copy.footer}</p>
      </section>

      <section className="flex flex-col px-4 py-5 sm:px-6 sm:py-7 md:px-12 md:py-8 lg:min-h-0 lg:overflow-y-auto lg:px-16">
        <div className="flex items-center justify-between gap-4">
          <Link href="/login" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink">
            <ArrowLeft className="size-4" />
            All classes
          </Link>
          {/* Desktop shows the logo in the dark panel, so it only appears here on phones and tablets. */}
          <Logo src="/NI_Blue.png" className="h-8 px-0 sm:h-9 lg:hidden" />
        </div>
        <div className="flex flex-1 items-start justify-center pt-8 md:items-center md:pt-4">
          <LoginForm tier={tier} />
        </div>
      </section>
    </div>
  );
};

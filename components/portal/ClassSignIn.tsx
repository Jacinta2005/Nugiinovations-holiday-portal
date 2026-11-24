import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/portal/Logo";
import { LoginForm } from "@/components/portal/LoginForm";
import { classArtSrc, classSignInCopy } from "@/lib/portal/class-login";
import type { ClassTier } from "@/lib/portal/session";

export const ClassSignIn = ({ tier }: { tier: ClassTier }) => {
  const copy = classSignInCopy[tier];

  return (
    <div className="grid min-h-screen bg-[#f7f4ee] lg:grid-cols-2">
      <section className="flex min-h-[520px] flex-col bg-ink px-6 py-7 text-white md:px-12 md:py-10 lg:min-h-screen">
        <Logo src="/NI.png" className="h-12 px-0 md:h-14" />
        <div className="mt-12 max-w-md md:mt-16">
          <h1 className="font-display text-4xl leading-[1.05] font-semibold md:text-6xl">
            {copy.headline[0]}
            <span className="block">{copy.headline[1]}</span>
          </h1>
          <p className="mt-4 text-sm text-white/70 md:text-base">{copy.aside}</p>
        </div>
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="grid size-60 place-items-center rounded-full bg-[#182552] md:size-80">
            <img src={classArtSrc[copy.art]} alt="" className="h-40 w-auto md:h-52" />
          </div>
        </div>
        <p className="pb-2 text-sm font-semibold text-gold md:text-base">{copy.footer}</p>
      </section>

      <section className="flex flex-col px-6 py-8 md:px-12 md:py-10 lg:px-16">
        <Link href="/login" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink">
          <ArrowLeft className="size-4" />
          All classes
        </Link>
        <div className="flex flex-1 items-start pt-8 lg:pt-14">
          <LoginForm tier={tier} />
        </div>
      </section>
    </div>
  );
};

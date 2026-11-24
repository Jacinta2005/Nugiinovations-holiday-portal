import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/portal/Logo";
import { Button } from "@/components/ui/Button";
import { classArtSrc, classCards, classOrder, classSlug } from "@/lib/portal/class-login";

const Spark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path d="M12 1.2 14.2 9 22 11.2 14.2 13.6 12 21.6 9.8 13.6 2 11.2 9.8 9 12 1.2Z" fill="currentColor" />
  </svg>
);

export const ClassPicker = () => (
  <div className="flex min-h-screen flex-col bg-[#f6f4ef] text-ink">
    <header className="relative overflow-hidden bg-ink text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 pt-6 md:px-10 md:pt-8">
        <Logo src="/NI.png" className="h-12 px-0 md:h-14" />
        <p className="max-w-[16rem] text-right text-sm text-white/75 sm:max-w-none">A little learning. A world of possibility.</p>
      </div>
      <div className="relative mx-auto max-w-6xl px-5 pt-8 pb-32 md:px-10 md:pt-10 md:pb-40">
        <p className="inline-flex rounded-full bg-[#1c2a5c] px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-gold">
          LEARN. PLAY. DISCOVER.
        </p>
        <h1 className="mt-5 max-w-xl font-display text-5xl leading-[1.02] font-semibold md:text-7xl">
          Holiday program
          <span className="block text-gold">portal.</span>
        </h1>
        <p className="mt-4 max-w-md text-base text-white/75 md:text-lg">Your next big adventure starts with your class.</p>
        <div className="pointer-events-none absolute top-2 right-6 hidden lg:block" aria-hidden>
          <Spark className="absolute -top-1 left-8 size-7 text-gold" />
          <Spark className="absolute right-0 bottom-4 size-4 text-[#d9ccf7]" />
          <div className="relative size-52">
            <div className="absolute inset-6 rounded-full bg-gold shadow-[0_12px_30px_rgba(245,197,66,0.25)]" />
            <svg className="absolute inset-0 size-full" viewBox="0 0 200 200">
              <ellipse cx="100" cy="96" rx="90" ry="34" transform="rotate(-22 100 96)" fill="none" stroke="#101d49" strokeWidth="2.5" />
            </svg>
            <p className="absolute inset-0 grid place-items-center px-12 text-center font-display text-[22px] leading-tight font-semibold text-ink">
              Ready, set, grow!
            </p>
          </div>
        </div>
      </div>
    </header>

    <div className="relative z-10 mx-auto -mt-24 grid w-full max-w-6xl gap-5 px-5 md:-mt-28 md:grid-cols-3 md:px-10">
      {classOrder.map((tier) => {
        const card = classCards[tier];
        return (
          <article key={tier} className="flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_18px_40px_rgba(16,29,73,0.08)]">
            <div className={`grid h-52 place-items-center ${card.wash}`}>
              <img src={classArtSrc[card.art]} alt="" className="h-40 w-auto" />
            </div>
            <div className="flex flex-1 flex-col px-6 pt-5 pb-6">
              <h2 className="font-display text-[28px] font-semibold">{card.title}</h2>
              <p className="mt-1 text-sm text-muted">{card.tagline}</p>
              <Button
                href={`/login/${classSlug[tier]}`}
                full
                className="mt-5 h-12 justify-between rounded-full bg-ink px-5 text-white hover:bg-primary-hover"
              >
                {card.action}
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </article>
        );
      })}
    </div>

    <footer className="mx-auto mt-auto w-full max-w-6xl px-5 pt-16 pb-8 md:px-10">
      <div className="flex flex-col gap-3 border-t border-[#e6e1d6] pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Small steps today. Big discoveries tomorrow.</p>
        <p>Need a hand? Ask your tutor.</p>
      </div>
    </footer>
  </div>
);

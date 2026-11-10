import { Logo } from "@/components/portal/Logo";

export const WelcomePanel = () => (
  <section className="rounded-[28px] bg-[#efedff] px-6 py-8 md:px-10 md:py-12">
    <p className="text-xs font-bold tracking-[0.14em] text-primary">A LITTLE LEARNING. A WORLD OF POSSIBILITY.</p>
    <h2 className="mt-4 max-w-md font-display text-4xl leading-tight font-semibold text-ink md:text-5xl">
      Big ideas start with small steps.
    </h2>
    <p className="mt-4 max-w-md text-sm leading-6 text-muted md:text-base">
      Write a story. Build a game. Discover what you can do, one day at a time.
    </p>
    <div className="mt-8 rounded-[24px] bg-white p-5 shadow-card">
      <div className="flex gap-1">
        <span className="size-2 rounded-full bg-primary" />
        <span className="size-2 rounded-full bg-success" />
        <span className="size-2 rounded-full bg-gold" />
      </div>
      <div className="mt-4 grid grid-cols-4 gap-3">
        {[
          ["W", "bg-[#e7f0ff] text-[#2457c5]"],
          ["X", "bg-[#e5f7ee] text-[#178a56]"],
          ["P", "bg-[#fff4d8] text-[#9a6b12]"],
          ["Py", "bg-[#f3e9ff] text-[#7a3ff2]"],
        ].map(([letter, tone]) => (
          <span key={letter} className={`grid h-16 place-items-center rounded-2xl font-display text-xl font-semibold ${tone}`}>
            {letter}
          </span>
        ))}
      </div>
      <p className="mt-5 font-display text-lg font-semibold">Your next discovery awaits</p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#eceef4]">
        <div className="h-full w-1/3 rounded-full bg-primary" />
      </div>
      <p className="mt-3 text-xs text-muted">365 days · 4 courses · Endless possibilities</p>
    </div>
    <p className="mt-6 text-xs font-semibold text-primary">Made for curious minds, ages 8–11.</p>
  </section>
);

export const AuthFrame = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen bg-white px-5 py-6 text-ink md:px-10">
    <Logo />
    <div className="mx-auto grid max-w-6xl items-center gap-10 py-8 lg:grid-cols-2 lg:gap-16 lg:py-14">
      <div className="order-2 lg:order-1">
        <WelcomePanel />
      </div>
      <div className="order-1 lg:order-2">{children}</div>
    </div>
    <p className="pb-6 text-sm text-subtle">Nugi Innovations · A safe space to learn and grow.</p>
  </div>
);

import { classProfiles, type ClassTier } from "@/lib/portal/session";
import { EmptyState } from "@/components/ui/EmptyState";

export const ClassPreview = ({ tier }: { tier: ClassTier }) => {
  const profile = classProfiles[tier];
  return (
    <div>
      <p className="text-xs font-bold tracking-[0.14em] text-primary">{profile.label.toUpperCase()} · {profile.agesLabel.toUpperCase()}</p>
      <h1 className="mt-3 font-display text-3xl font-semibold md:text-4xl">{profile.label} is getting ready</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{profile.summary}</p>
      <div className="mt-6">
        <EmptyState
          title="Lessons for this age come next"
          body={
            tier === "BARON"
              ? "Baron Class is for ages 3–7. The Viscount lessons on this portal are for ages 8–11, so they stay hidden here. Picture-led lessons for Baron will use the same student routes."
              : "Earl Class is for ages 11–15. Learners share these routes, with a more independent pace. That set of lessons is not in this Viscount preview."
          }
        />
      </div>
    </div>
  );
};

export const PageIntro = ({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) => (
  <header className="mb-6">
    {eyebrow ? <p className="text-xs font-bold tracking-[0.12em] text-primary uppercase">{eyebrow}</p> : null}
    <h1 className="font-display text-3xl font-semibold text-ink md:text-[40px]">{title}</h1>
    {subtitle ? <p className="mt-2 text-sm leading-6 text-muted md:text-base">{subtitle}</p> : null}
  </header>
);

export const PortalFooter = () => (
  <p className="mt-8 text-xs text-subtle">Nugi Innovations · One small step, every day.</p>
);

import { cn } from "@/lib/utils";

export const Card = ({ className, children, ...props }: React.HTMLAttributes<HTMLElement>) => (
  <section className={cn("rounded-card border border-line bg-white p-5 shadow-card md:p-6", className)} {...props}>
    {children}
  </section>
);

export const StatCard = ({
  label,
  value,
  hint,
  accent = false,
  className,
}: {
  label: string;
  value: string;
  hint?: string;
  accent?: boolean;
  className?: string;
}) => (
  <article className={cn("rounded-card border border-line bg-white p-5 shadow-card", accent && "bg-primary-wash", className)}>
    <p className="text-sm text-muted">{label}</p>
    <p className={cn("mt-2 font-display text-3xl font-semibold text-ink", accent && "text-primary")}>{value}</p>
    {hint ? <p className="mt-2 text-sm text-muted">{hint}</p> : null}
  </article>
);

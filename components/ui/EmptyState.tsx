export const EmptyState = ({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: React.ReactNode;
}) => (
  <div className="rounded-card border border-dashed border-line bg-white px-6 py-14 text-center">
    <h2 className="font-display text-2xl font-semibold text-ink">{title}</h2>
    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">{body}</p>
    {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
  </div>
);

export const Skeleton = ({ className }: { className?: string }) => (
  <div className={`animate-pulse rounded-2xl bg-[#e7e9f2] ${className || "h-24"}`} />
);

export const Spinner = ({ label = "Loading" }: { label?: string }) => (
  <span className="inline-flex items-center gap-2 text-sm text-muted" role="status">
    <span className="size-4 animate-spin rounded-full border-2 border-primary border-r-transparent" />
    {label}
  </span>
);

export const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <section className="min-w-0">{children}</section>
);

export const PageBody = ({ children }: { children?: React.ReactNode }) => (
  <div className="min-w-0">{children}</div>
);

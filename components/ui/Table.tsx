import { cn } from "@/lib/utils";

export const DataTable = ({
  head,
  children,
  className,
}: {
  head: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={cn("overflow-x-auto", className)}>
    <table className="w-full min-w-[640px] border-separate border-spacing-y-2 text-left text-sm">
      <thead className="text-xs tracking-wide text-subtle uppercase">{head}</thead>
      <tbody>{children}</tbody>
    </table>
  </div>
);

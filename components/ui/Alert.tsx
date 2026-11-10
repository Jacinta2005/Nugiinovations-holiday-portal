import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const alertStyles = cva("rounded-2xl px-4 py-3 text-sm", {
  variants: {
    tone: {
      success: "bg-success-soft text-success",
      warning: "bg-cream text-cream-ink",
      info: "bg-primary-wash text-ink",
      danger: "bg-danger-soft text-danger",
    },
  },
  defaultVariants: { tone: "info" },
});

type AlertProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof alertStyles> & { title?: string };

export const Alert = ({ className, tone, title, children, ...props }: AlertProps) => (
  <div className={cn(alertStyles({ tone }), className)} role="status" {...props}>
    {title ? <p className="font-semibold">{title}</p> : null}
    {children ? <div className={title ? "mt-1" : undefined}>{children}</div> : null}
  </div>
);

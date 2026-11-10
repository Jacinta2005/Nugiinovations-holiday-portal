import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeStyles = cva("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold", {
  variants: {
    tone: {
      progress: "bg-warning-soft text-warning",
      success: "bg-success-soft text-success",
      neutral: "bg-[#eef0f6] text-muted",
      info: "bg-primary-soft text-primary",
      danger: "bg-danger-soft text-danger",
      inverse: "bg-white/20 text-white",
    },
  },
  defaultVariants: { tone: "neutral" },
});

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeStyles>;

export const Badge = ({ className, tone, ...props }: BadgeProps) => (
  <span className={cn(badgeStyles({ tone }), className)} {...props} />
);

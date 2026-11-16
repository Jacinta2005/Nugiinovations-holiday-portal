import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2 rounded-control font-semibold transition disabled:cursor-not-allowed disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "bg-gold text-ink hover:bg-gold-hover",
        secondary: "border border-line bg-white text-ink hover:bg-primary-wash",
        inverse: "bg-gold text-ink hover:bg-gold-hover",
        ghost: "bg-transparent text-ink hover:bg-gold/30",
        muted: "bg-[#eceef5] text-muted",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-4 text-sm",
        lg: "h-12 px-5 text-sm",
      },
      full: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: { variant: "primary", size: "md", full: false },
  },
);

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonStyles> & { href?: string };

export const Button = ({ className, variant, size, full, href, children, ...props }: ButtonProps) => {
  const styles = cn(buttonStyles({ variant, size, full }), className);
  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }
  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
};

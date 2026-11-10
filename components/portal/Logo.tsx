import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => (
  <img src="/brand/ni-logo.png" alt="Nugi Innovations" className={cn("h-11 w-auto", className)} />
);

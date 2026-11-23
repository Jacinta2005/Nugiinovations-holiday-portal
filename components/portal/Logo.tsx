import { cn } from "@/lib/utils";

export const Logo = ({ className, src = "/brand/ni-logo.png" }: { className?: string; src?: string }) => (
  <img src={src} alt="Nugi Innovations" className={cn("h-11 2xl:h-13 w-fit px-2", className)} />
);

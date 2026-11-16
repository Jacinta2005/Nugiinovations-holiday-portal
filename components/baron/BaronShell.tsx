"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WorldScenery } from "@/components/baron/WorldScenery";
import { useBaronLearning } from "@/components/baron/BaronLearningState";
import { baronButtonSounds, playBaronSfx, unlockBaronAudio } from "@/lib/portal/baron-audio";
import { cn } from "@/lib/utils";
import type { SessionUser } from "@/lib/portal/session";
import type { BaronChild } from "@/lib/portal/baron-content";

const destinations = [
  {
    href: "/student",
    label: "Map",
    icon: "/baron/icons/map.svg",
    sound: "map" as const,
    match: ["/student", "/student/map", "/student/lessons"],
  },
  {
    href: "/student/adventure",
    label: "Trail",
    icon: "/baron/icons/pointer.svg",
    sound: "trail" as const,
    match: ["/student/adventure", "/student/activities"],
  },
  {
    href: "/student/chest",
    label: "Chest",
    icon: "/baron/icons/chest.svg",
    sound: "chest" as const,
    match: ["/student/chest"],
  },
  {
    href: "/student/picture-words",
    label: "Book",
    icon: "/baron/icons/book.svg",
    sound: "book" as const,
    match: ["/student/picture-words", "/student/word-wall", "/student/creations"],
  },
];

const isActive = (pathname: string, match: string[]) =>
  match.some((href) =>
    href === "/student" ? pathname === "/student" || pathname === "/student/map" : pathname === href || pathname.startsWith(`${href}/`),
  );

export const BaronShell = ({
  user,
  child,
  children,
  showNav = true,
  showScenery = true,
}: {
  user: SessionUser;
  child?: BaronChild | null;
  children: React.ReactNode;
  showNav?: boolean;
  showScenery?: boolean;
}) => {
  const pathname = usePathname();
  const hideChrome = pathname === "/student/who";
  const hideBottomNav =
    hideChrome || /\/student\/lessons\/hello-computer\/(play|do|review)/.test(pathname);
  const { progress } = useBaronLearning();
  const textLarge = progress.settings.textSize === "large";

  return (
    <div
      data-class="baron"
      className={cn("relative min-h-dvh overflow-x-hidden", textLarge && "text-[17px] md:text-[18px]")}
    >
      {showScenery ? <WorldScenery /> : null}
      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[1194px] flex-col gap-6 p-4 md:gap-6 md:p-8">
        {!hideChrome && child ? (
          <div className="sr-only">
            Playing as {child.name} · {user.name}
          </div>
        ) : null}
        <div className="flex flex-1 flex-col">{children}</div>
        {showNav && !hideBottomNav ? (
          <nav className="relative z-10 flex h-20 items-center justify-center gap-4 md:gap-6">
            {destinations.map((item) => {
              const active = isActive(pathname, item.match);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "baron-interactive flex items-center gap-3 rounded-[20px] border-2 px-[22px] py-3 font-black text-[20px] text-[var(--baron-midnight)] shadow-[0_5px_0_0_var(--baron-shadow)]",
                    active
                      ? "border-[var(--baron-midnight)] bg-[var(--baron-blueberry)]"
                      : "border-[var(--baron-pebble)] bg-white",
                  )}
                  onClick={() => {
                    unlockBaronAudio();
                    playBaronSfx(baronButtonSounds[item.sound]);
                  }}
                >
                  <img src={item.icon} alt="" className="size-10" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        ) : null}
      </div>
    </div>
  );
};

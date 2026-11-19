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
    href: "/student/map",
    label: "Map",
    icon: "/baron/icons/map.svg",
    sound: "map" as const,
    match: ["/student/map"],
  },
  {
    href: "/student/treasure-trail",
    label: "Trail",
    icon: "/baron/icons/pointer.svg",
    sound: "trail" as const,
    match: ["/student/treasure-trail"],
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
  {
    href: "/student/break",
    label: "Stretch",
    icon: "/baron/icons/stretch.svg",
    sound: "primary" as const,
    match: ["/student/break"],
  },
];

const isActive = (pathname: string, match: string[]) =>
  match.some((href) => pathname === href || pathname.startsWith(`${href}/`));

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
  const hideChrome = pathname === "/student/who" || pathname === "/student/welcome-back";
  const hideBottomNav =
    hideChrome ||
    pathname === "/student/map" ||
    pathname === "/student/together" ||
    pathname === "/student/creations" ||
    pathname === "/student/chest" ||
    pathname.startsWith("/student/activities/") ||
    /\/student\/lessons\/hello-computer\/(play|do|review|watch|tap-computer|draw-computer|star-time|quiz|you-did-it)/.test(
      pathname,
    );
  // Who's playing / Welcome back keep world scenery (quiet) so Pixel sits on the hills
  const hideScenery = pathname === "/student/map";
  const quietScenery =
    hideChrome ||
    pathname === "/student/together" ||
    pathname === "/student/adventure" ||
    pathname === "/student/treasure-trail" ||
    pathname === "/student/creations" ||
    pathname === "/student/chest" ||
    pathname.startsWith("/student/activities/") ||
    pathname === "/student/break" ||
    pathname.includes("/star-time") ||
    pathname.includes("/you-did-it") ||
    pathname.includes("/quiz/results");
  const { progress } = useBaronLearning();
  const textLarge = progress.settings.textSize === "large";

  return (
    <div
      data-class="baron"
      className={cn("relative min-h-dvh overflow-x-hidden", textLarge && "text-[16px] md:text-[17px]")}
    >
      {showScenery && !hideScenery ? <WorldScenery quiet={quietScenery} /> : null}
      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[1194px] flex-col gap-6 p-4 md:gap-6 md:p-8">
        {!hideChrome && child ? (
          <div className="sr-only">
            Playing as {child.name} · {user.name}
          </div>
        ) : null}
        <div className="flex flex-1 flex-col">{children}</div>
        {showNav && !hideBottomNav ? (
          <nav className="relative z-10 flex h-16 items-center justify-center gap-2 md:gap-4">
            {destinations.map((item) => {
              const active = isActive(pathname, item.match);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "baron-interactive flex items-center gap-2 rounded-[16px] border-2 px-3 py-2 text-sm font-black text-[var(--baron-midnight)] shadow-[0_4px_0_0_var(--baron-shadow)] md:px-4 md:text-base",
                    active
                      ? "border-[var(--baron-midnight)] bg-[var(--baron-blueberry)]"
                      : "border-[var(--baron-pebble)] bg-white",
                  )}
                  onClick={() => {
                    unlockBaronAudio();
                    playBaronSfx(baronButtonSounds[item.sound]);
                  }}
                >
                  <img src={item.icon} alt="" className="size-6 md:size-7" />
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

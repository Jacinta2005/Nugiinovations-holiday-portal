"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import {
  BookOpen,
  ChevronsUpDown,
  ClipboardList,
  FileCheck2,
  Home,
  LayoutGrid,
  Menu,
  Settings,
  TrendingUp,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { signOut } from "@/lib/portal/actions";
import { classProfiles, type SessionUser } from "@/lib/portal/session";
import type { NavIcon, NavItem } from "@/lib/portal/navigation";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import { Logo } from "@/components/portal/Logo";

const icons: Record<NavIcon, React.ComponentType<{ className?: string }>> = {
  home: Home,
  learn: LayoutGrid,
  lessons: BookOpen,
  tasks: ClipboardList,
  leaderboard: Trophy,
  progress: TrendingUp,
  profile: Settings,
  learners: Users,
  review: FileCheck2,
};

const isActive = (pathname: string, item: NavItem) => {
  const matches = item.match || [item.href];
  return matches.some((href) => (href === "/student" || href === "/tutor" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)));
};

const NavLinks = ({
  items,
  onNavigate,
  onDark = false,
}: {
  items: NavItem[];
  onNavigate?: () => void;
  onDark?: boolean;
}) => {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1">
      {items.map((item) => {
        const Icon = icons[item.icon];
        const active = isActive(pathname, item);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium",
              onDark ? "text-white/75 hover:bg-white/10" : "text-muted hover:bg-primary-wash",
              active && "bg-gold font-semibold text-ink hover:bg-gold",
            )}
          >
            <Icon className="size-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
};

const SidebarBody = ({
  user,
  nav,
  onNavigate,
}: {
  user: SessionUser;
  nav: NavItem[];
  onNavigate?: () => void;
}) => {
  const profile = classProfiles[user.classTier];
  const roleLabel = user.role === "TUTOR" ? "Tutor" : user.role === "ADMIN" ? "Admin" : "Student";
  return (
    <div className="flex h-full flex-col text-white">
      <Logo src="/NI.png" className="h-10 max-w-full" />
      <div className="mt-6 px-2">
        <p className="text-[10px] font-bold tracking-[0.14em] text-white/50">
          {user.role === "TUTOR" ? "TUTOR WORKSPACE" : "YOUR CLASS"}
        </p>
        <p className="mt-1 font-display text-base font-semibold text-white">{profile.label}</p>
        <p className="text-xs text-white/65">
          {user.role === "TUTOR" ? "Holiday programme" : `${profile.agesLabel} · ${roleLabel}`}
        </p>
      </div>
      <div className="mt-5">
        <NavLinks items={nav} onNavigate={onNavigate} onDark />
      </div>
      <div className="mt-auto pt-6">
        <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">
          <p className="font-semibold">A little every day.</p>
          <p className="mt-1 text-xs leading-5 text-white/75">Small steps today. Big discoveries tomorrow.</p>
        </div>
        <div className="mt-3">
          <ProfileMenu user={user} variant="sidebar" onNavigate={onNavigate} />
        </div>
        <p className="mt-4 px-1 text-xs text-white/50">
          {user.role === "TUTOR" ? "Need a hand? The programme team can help." : "Need a hand? Ask your tutor."}
        </p>
      </div>
    </div>
  );
};

const ProfileMenu = ({
  user,
  variant = "header",
  onNavigate,
}: {
  user: SessionUser;
  variant?: "header" | "sidebar";
  onNavigate?: () => void;
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const profile = classProfiles[user.classTier];
  const subtitle = user.role === "TUTOR" ? "Class tutor" : profile.label;
  const inSidebar = variant === "sidebar";

  // Close the menu when clicking anywhere else or pressing Escape.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    onNavigate?.();
  };

  return (
    <div ref={ref} className="relative">
      {inSidebar ? (
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-2xl bg-white/10 px-3 py-2.5 text-left text-white hover:bg-white/15"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
        >
          <Avatar initials={user.initials} className="bg-gold text-ink" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold">{user.name}</span>
            <span className="block truncate text-xs text-white/65">{subtitle}</span>
          </span>
          <ChevronsUpDown className="size-4 shrink-0 text-white/60" />
        </button>
      ) : (
        <button type="button" className="flex items-center gap-3" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
          <span className="hidden text-right sm:block">
            <span className="block text-sm font-semibold text-ink">{user.name}</span>
            <span className="block text-xs text-muted">{subtitle}</span>
          </span>
          <Avatar initials={user.initials} />
        </button>
      )}
      {open ? (
        <div
          className={cn(
            "absolute z-30 rounded-card border border-line bg-white p-3 text-ink shadow-card",
            inSidebar ? "bottom-full left-0 mb-2 w-full" : "top-14 right-0 w-64",
          )}
        >
          <div className="flex items-center gap-3 px-2 py-2">
            <Avatar initials={user.initials} />
            <span>
              <span className="block text-sm font-semibold">{user.name}</span>
              <span className="block text-xs text-muted">{subtitle}</span>
            </span>
          </div>
          {user.role === "STUDENT" ? (
            <Link href="/student/profile" className="block rounded-xl px-3 py-2 text-sm font-semibold text-primary hover:bg-primary-wash" onClick={close}>
              My profile
            </Link>
          ) : null}
          <form action={signOut}>
            <button type="submit" className="block w-full rounded-xl px-3 py-2 text-left text-sm font-semibold text-primary hover:bg-primary-wash">
              Sign out
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
};

export const AppShell = ({
  user,
  nav,
  mobileNav,
  moreNav = [],
  portalLabel,
  children,
}: {
  user: SessionUser;
  nav: NavItem[];
  mobileNav: NavItem[];
  moreNav?: NavItem[];
  portalLabel: string;
  children: React.ReactNode;
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className={cn("min-h-screen bg-canvas text-ink", user.classTier === "BARON" && "text-[17px]")} data-class={user.classTier.toLowerCase()}>
      {/* On large screens the sidebar and the page content scroll separately,
          so scrolling over the sidebar never moves the page. */}
      <div className="lg:grid lg:h-screen lg:grid-cols-[248px_minmax(0,1fr)] lg:overflow-hidden">
        <aside className="hidden h-screen overflow-y-auto overscroll-contain bg-ink px-4 py-5 lg:block">
          <SidebarBody user={user} nav={nav} />
        </aside>
        <div className="min-w-0 lg:h-screen lg:overflow-y-auto">
          {/* Top bar is only for phones and tablets; on large screens the sidebar has the logo and profile. */}
          <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-line/80 bg-canvas/95 px-4 py-3 backdrop-blur md:px-6 lg:hidden">
            <div className="flex items-center gap-3">
              <button type="button" className="hidden size-10 place-items-center rounded-xl border border-line bg-white md:grid" onClick={() => setMenuOpen(true)} aria-label="Open navigation">
                <Menu className="size-5" />
              </button>
              <Logo src="/NI_Blue.png" className="h-9" />
            </div>
            <ProfileMenu user={user} />
          </header>
          <main className="px-4 pt-6 pb-28 md:px-6 lg:px-8 lg:pb-10">{children}</main>
        </div>
      </div>

      <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-40 bg-ink/30 lg:hidden" />
          <Dialog.Content className="fixed inset-y-0 left-0 z-50 w-[280px] bg-ink p-4 shadow-card lg:hidden">
            <Dialog.Title className="sr-only">Navigation</Dialog.Title>
            <button type="button" className="absolute top-4 right-4 text-white" onClick={() => setMenuOpen(false)} aria-label="Close navigation">
              <X className="size-5" />
            </button>
            <SidebarBody user={user} nav={nav} onNavigate={() => setMenuOpen(false)} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-white px-2 py-2 md:hidden">
        {mobileNav.map((item) => {
          const Icon = icons[item.icon];
          const active = isActive(pathname, item);
          return (
            <Link key={item.href} href={item.href} className={cn("flex flex-col items-center gap-1 rounded-xl py-1 text-[11px] font-semibold text-muted", active && "bg-gold text-ink")}>
              <Icon className="size-5" />
              {item.label}
            </Link>
          );
        })}
        <button type="button" className="flex flex-col items-center gap-1 py-1 text-[11px] font-semibold text-muted" onClick={() => setMoreOpen(true)}>
          <Menu className="size-5" />
          More
        </button>
      </nav>

      <Dialog.Root open={moreOpen} onOpenChange={setMoreOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-40 bg-ink/30" />
          <Dialog.Content className="fixed inset-x-0 bottom-0 z-50 rounded-t-card bg-white p-5">
            <Dialog.Title className="font-display text-lg font-semibold">More</Dialog.Title>
            <div className="mt-4">
              <NavLinks items={moreNav} onNavigate={() => setMoreOpen(false)} />
            </div>
            <form action={signOut} className="mt-3">
              <button type="submit" className="px-3 py-2 text-sm font-semibold text-primary">
                Sign out
              </button>
            </form>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
};

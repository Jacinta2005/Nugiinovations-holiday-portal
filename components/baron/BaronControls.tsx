"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { BaronStageState } from "@/lib/portal/baron-content";
import { speakBaron, speakTaskIfEnabled, type BaronSpeakStyle } from "@/lib/portal/baron-speak";
import {
  baronButtonSounds,
  playBaronSfx,
  subscribeBaronMusic,
  toggleBaronMusic,
  unlockBaronAudio,
} from "@/lib/portal/baron-audio";
import { signOut } from "@/lib/portal/actions";
import { useBaronLearningOptional } from "@/components/baron/BaronLearningState";

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  href?: string;
  sound?: keyof typeof baronButtonSounds;
};

const withClickSound =
  (sound: keyof typeof baronButtonSounds, onClick?: () => void) => () => {
    unlockBaronAudio();
    playBaronSfx(baronButtonSounds[sound]);
    onClick?.();
  };

export const BaronPrimaryButton = ({
  children,
  className,
  type = "button",
  onClick,
  disabled,
  href,
  sound = "primary",
}: ButtonProps) => {
  const classes = cn("baron-btn-primary min-w-[132px]", disabled && "pointer-events-none opacity-50", className);
  if (href && !disabled) {
    return (
      <Link
        href={href}
        className={classes}
        onClick={() => {
          unlockBaronAudio();
          playBaronSfx(baronButtonSounds[sound]);
          onClick?.();
        }}
      >
        {children}
        <img src="/baron/icons/arrow-right.svg" alt="" className="size-5" />
      </Link>
    );
  }
  return (
    <button type={type} onClick={withClickSound(sound, onClick)} disabled={disabled} className={classes}>
      {children}
      <img src="/baron/icons/arrow-right.svg" alt="" className="size-5" />
    </button>
  );
};

export const BaronSecondaryButton = ({
  children,
  className,
  type = "button",
  onClick,
  disabled,
  href,
  sound = "back",
}: ButtonProps) => {
  const classes = cn("baron-btn-secondary", disabled && "pointer-events-none opacity-50", className);
  if (href && !disabled) {
    return (
      <Link
        href={href}
        className={classes}
        onClick={() => {
          unlockBaronAudio();
          playBaronSfx(baronButtonSounds[sound]);
        }}
      >
        <img src="/baron/icons/arrow-left.svg" alt="" className="size-5" />
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={withClickSound(sound, onClick)} disabled={disabled} className={classes}>
      <img src="/baron/icons/arrow-left.svg" alt="" className="size-5" />
      {children}
    </button>
  );
};

/** Top-right speaker: toggles looping background music. */
export const BaronSpeakerButton = ({
  className,
}: {
  className?: string;
  /** Kept for API compatibility; music is the speaker's job. */
  text?: string;
}) => {
  const learning = useBaronLearningOptional();
  const [musicOn, setMusicOn] = useState(false);

  useEffect(() => {
    // Subscribe is the single source of truth — avoids mute-slash flash from settings races
    return subscribeBaronMusic(setMusicOn);
  }, []);

  return (
    <button
      type="button"
      className={cn("baron-speaker relative", !musicOn && "opacity-75", className)}
      aria-label={musicOn ? "Mute background music" : "Play background music"}
      title={musicOn ? "Music on — tap to mute" : "Tap for background music"}
      onClick={() => {
        const on = toggleBaronMusic();
        learning?.updateSettings({ musicMuted: !on });
        setMusicOn(on);
      }}
    >
      <img src="/baron/icons/volume.svg" alt="" className="size-6" />
      {!musicOn ? (
        <span className="pointer-events-none absolute inset-x-2 top-1/2 h-0.5 -rotate-45 bg-[var(--baron-midnight)]" />
      ) : null}
    </button>
  );
};

/** Auto read-aloud for the current task when enabled in settings. */
export const BaronTaskNarrator = ({
  text,
  onceKey,
  style = "task",
}: {
  text: string;
  onceKey?: string;
  style?: BaronSpeakStyle;
}) => {
  const learning = useBaronLearningOptional();
  useEffect(() => {
    if (!learning) return;
    const { readAloud, volume } = learning.progress.settings;
    const t = window.setTimeout(() => {
      speakTaskIfEnabled(text, readAloud, volume, onceKey, style);
    }, 450);
    return () => window.clearTimeout(t);
  }, [learning, onceKey, style, text]);
  return null;
};

export const ProgressStep = ({
  label,
  state,
}: {
  label: string;
  state: BaronStageState;
}) => {
  const icon =
    state === "done" ? "/baron/icons/check.svg" : state === "locked" ? "/baron/icons/lock.svg" : "/baron/icons/pointer.svg";
  return (
    <div className="flex w-[88px] flex-col items-center gap-2">
      <div
        className={cn(
          "flex size-[56px] items-center justify-center rounded-[20px] border-2 transition-transform",
          state === "done" && "border-[#64a98c] bg-[var(--baron-mint)]",
          state === "current" &&
            "baron-bounce-soft border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-blueberry)] shadow-[0_5px_0_0_var(--baron-shadow)]",
          state === "locked" && "border-[var(--baron-pebble)] bg-[#e6e9ef]",
        )}
      >
        <img src={icon} alt="" className="size-6" />
      </div>
      <p className="text-center text-sm font-extrabold text-[var(--baron-midnight)]">{label}</p>
    </div>
  );
};

/** Speaks the current task out loud (separate from background music). */
export const BaronHearTaskButton = ({
  text,
  style = "task",
}: {
  text: string;
  style?: BaronSpeakStyle;
}) => {
  const learning = useBaronLearningOptional();
  const volume = learning?.progress.settings.volume ?? 70;
  return (
    <button
      type="button"
      className="baron-speaker"
      aria-label="Hear this task"
      title="Hear this task"
      onClick={() => {
        unlockBaronAudio();
        playBaronSfx("task-chime");
        speakBaron(text, volume, { chime: false, style });
      }}
    >
      <span className="baron-display text-sm font-semibold leading-none">Aa</span>
    </button>
  );
};

/** Volume + logout — use beside titles so every screen gets both. */
export const BaronHeaderActions = ({
  className,
  speakerText,
}: {
  className?: string;
  speakerText?: string;
}) => (
  <div className={cn("flex items-center gap-2", className)}>
    <BaronSpeakerButton text={speakerText} />
    <BaronLogoutButton />
  </div>
);

/** Sign out — matches speaker control chrome, with confirm popup. */
export const BaronLogoutButton = ({ className }: { className?: string }) => {
  const [open, setOpen] = useState(false);
  const [portalRoot, setPortalRoot] = useState<Element | null>(null);

  useEffect(() => {
    // Keep popup inside Baron theme scope (`[data-class="baron"]`) so styles match.
    setPortalRoot(document.querySelector('[data-class="baron"]'));
  }, []);

  return (
    <>
      <button
        type="button"
        className={cn("baron-speaker", className)}
        aria-label="Log out"
        title="Log out"
        onClick={() => {
          unlockBaronAudio();
          playBaronSfx("click-soft");
          setOpen(true);
        }}
      >
        <img src="/baron/icons/logout.svg" alt="" className="size-6" />
      </button>

      {open && portalRoot
        ? createPortal(
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--baron-midnight)]/40 p-4"
              role="dialog"
              aria-modal="true"
              aria-labelledby="baron-logout-title"
              onClick={() => {
                unlockBaronAudio();
                playBaronSfx("click-soft");
                setOpen(false);
              }}
            >
              <div
                className="w-full max-w-sm rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-white p-5 shadow-[0_8px_0_0_var(--baron-shadow)] md:p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="mx-auto flex size-16 items-center justify-center rounded-[20px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-peach)]">
                  <img src="/baron/icons/logout.svg" alt="" className="size-8" />
                </div>
                <h2
                  id="baron-logout-title"
                  className="baron-display mt-4 text-center text-2xl font-semibold text-[var(--baron-midnight)]"
                >
                  Log out?
                </h2>
                <p className="mt-2 text-center text-sm font-bold text-[#788295]">
                  You can sign back in anytime to keep playing with Pixel.
                </p>
                <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                  <form action={signOut}>
                    <BaronPrimaryButton
                      type="submit"
                      className="!h-12 min-w-[150px] text-sm"
                      onClick={() => {
                        unlockBaronAudio();
                        playBaronSfx("click-soft");
                      }}
                    >
                      Yes, log out
                    </BaronPrimaryButton>
                  </form>
                  <button
                    type="button"
                    className="baron-btn-secondary !h-12 min-w-[150px] text-sm"
                    onClick={() => {
                      unlockBaronAudio();
                      playBaronSfx("click-soft");
                      setOpen(false);
                    }}
                  >
                    Stay
                  </button>
                </div>
              </div>
            </div>,
            portalRoot,
          )
        : null}
    </>
  );
};

export const BaronPageHeader = ({
  title,
  backHref = "/student",
  hideBack = false,
  speakText,
  autoSpeak = true,
  speakStyle = "task",
  leading,
}: {
  title: string;
  backHref?: string;
  hideBack?: boolean;
  /** Full task instruction for read-aloud (not just the heading). */
  speakText?: string;
  autoSpeak?: boolean;
  speakStyle?: BaronSpeakStyle;
  /** Optional content beside the title (e.g. avatar). */
  leading?: React.ReactNode;
}) => {
  const prompt = (speakText || title).trim();
  const onceKey = `${title}::${prompt}`;
  return (
    <div className="relative z-10 flex h-[56px] w-full items-center gap-2 md:gap-4">
      {hideBack ? (
        <div className="w-[112px]" />
      ) : (
        <BaronSecondaryButton href={backHref} className="w-[112px]">
          Back
        </BaronSecondaryButton>
      )}
      <div className="flex min-w-0 flex-1 items-center gap-2.5 md:gap-3">
        {leading}
        <h1 className="baron-display min-w-0 text-xl font-semibold text-[var(--baron-midnight)] md:text-[26px]">
          {title}
        </h1>
      </div>
      <div className="flex items-center gap-2">
        {autoSpeak ? <BaronHearTaskButton text={prompt} style={speakStyle} /> : null}
        <BaronHeaderActions />
      </div>
      {autoSpeak ? <BaronTaskNarrator text={prompt} onceKey={onceKey} style={speakStyle} /> : null}
    </div>
  );
};

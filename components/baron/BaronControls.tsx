"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { BaronStageState } from "@/lib/portal/baron-content";
import { speakBaron, speakTaskIfEnabled } from "@/lib/portal/baron-speak";
import {
  baronButtonSounds,
  playBaronSfx,
  subscribeBaronMusic,
  toggleBaronMusic,
  unlockBaronAudio,
} from "@/lib/portal/baron-audio";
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
  const classes = cn("baron-btn-primary min-w-[160px]", disabled && "pointer-events-none opacity-50", className);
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
        <img src="/baron/icons/arrow-right.svg" alt="" className="size-[26px]" />
      </Link>
    );
  }
  return (
    <button type={type} onClick={withClickSound(sound, onClick)} disabled={disabled} className={classes}>
      {children}
      <img src="/baron/icons/arrow-right.svg" alt="" className="size-[26px]" />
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
        <img src="/baron/icons/arrow-left.svg" alt="" className="size-[26px]" />
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={withClickSound(sound, onClick)} disabled={disabled} className={classes}>
      <img src="/baron/icons/arrow-left.svg" alt="" className="size-[26px]" />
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
      <img src="/baron/icons/volume.svg" alt="" className="size-8" />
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
}: {
  text: string;
  onceKey?: string;
}) => {
  const learning = useBaronLearningOptional();
  useEffect(() => {
    if (!learning) return;
    const { readAloud, volume } = learning.progress.settings;
    const t = window.setTimeout(() => {
      speakTaskIfEnabled(text, readAloud, volume, onceKey);
    }, 450);
    return () => window.clearTimeout(t);
  }, [learning, onceKey, text]);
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
    <div className="flex w-[112px] flex-col items-center gap-3">
      <div
        className={cn(
          "flex size-[72px] items-center justify-center rounded-[26px] border-2 transition-transform",
          state === "done" && "border-[#64a98c] bg-[var(--baron-mint)]",
          state === "current" &&
            "baron-bounce-soft border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-blueberry)] shadow-[0_5px_0_0_var(--baron-shadow)]",
          state === "locked" && "border-[var(--baron-pebble)] bg-[#e6e9ef]",
        )}
      >
        <img src={icon} alt="" className="size-8" />
      </div>
      <p className="text-center text-base font-extrabold text-[var(--baron-midnight)]">{label}</p>
    </div>
  );
};

/** Speaks the current task out loud (separate from background music). */
export const BaronHearTaskButton = ({ text }: { text: string }) => {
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
        speakBaron(text, volume, { chime: false });
      }}
    >
      <span className="baron-display text-lg font-semibold leading-none">Aa</span>
    </button>
  );
};

export const BaronPageHeader = ({
  title,
  backHref = "/student",
  hideBack = false,
  speakText,
  autoSpeak = true,
}: {
  title: string;
  backHref?: string;
  hideBack?: boolean;
  /** Full task instruction for read-aloud (not just the heading). */
  speakText?: string;
  autoSpeak?: boolean;
}) => {
  const prompt = (speakText || title).trim();
  const onceKey = `${title}::${prompt}`;
  return (
    <div className="relative z-10 flex h-[72px] w-full items-center gap-3 md:gap-6">
      {hideBack ? (
        <div className="w-[144px]" />
      ) : (
        <BaronSecondaryButton href={backHref} className="w-[144px]">
          Back
        </BaronSecondaryButton>
      )}
      <h1 className="baron-display min-w-0 flex-1 text-3xl font-semibold text-[var(--baron-midnight)] md:text-[40px]">
        {title}
      </h1>
      <div className="flex items-center gap-2">
        {autoSpeak ? <BaronHearTaskButton text={prompt} /> : null}
        <BaronSpeakerButton />
      </div>
      {autoSpeak ? <BaronTaskNarrator text={prompt} onceKey={onceKey} /> : null}
    </div>
  );
};

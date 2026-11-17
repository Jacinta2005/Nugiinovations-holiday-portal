"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { selectBaronChild, signOut } from "@/lib/portal/actions";
import { avatarChoices, colourChoices, stagePath } from "@/lib/portal/baron-curriculum";
import { useBaronFamily } from "@/components/baron/BaronFamilyState";
import { useBaronLearning } from "@/components/baron/BaronLearningState";
import { BaronPageHeader, BaronPrimaryButton, BaronSecondaryButton, BaronSpeakerButton } from "@/components/baron/BaronControls";
import { Pixel } from "@/components/baron/Pixel";
import { Logo } from "@/components/portal/Logo";
import { playBaronSfx, unlockBaronAudio } from "@/lib/portal/baron-audio";
import { cn } from "@/lib/utils";

export const WhoPlayingView = () => {
  const { children } = useBaronFamily();
  const [selected, setSelected] = useState(children[0]?.id || "maya");
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="relative z-10">
        <Logo className="h-10" />
      </div>
      <div className="relative z-10 flex h-[56px] w-full items-center gap-2 md:gap-4">
        <form action={signOut}>
          <BaronSecondaryButton type="submit" className="w-[112px]">
            Back
          </BaronSecondaryButton>
        </form>
        <h1 className="baron-display min-w-0 flex-1 text-xl font-semibold md:text-[24px]">Who&apos;s playing?</h1>
        <BaronSpeakerButton text="Who's playing? Pick your explorer." />
      </div>
      <div className="relative z-10 flex flex-1 flex-col gap-6">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {children.map((child) => (
            <button
              key={child.id}
              type="button"
              onClick={() => {
                unlockBaronAudio();
                playBaronSfx("pop");
                setSelected(child.id);
              }}
              className={cn(
                "baron-interactive flex h-[288px] w-[224px] flex-col items-center justify-center rounded-[36px] border-2 border-[var(--baron-midnight)]",
                selected === child.id ? "border-4 bg-[var(--baron-sunshine)]" : "bg-[var(--baron-mint)]",
              )}
              style={selected !== child.id ? { backgroundColor: child.colour } : undefined}
            >
              <img src={child.avatar} alt="" className="size-40 object-contain" />
              <span className="baron-display mt-2 text-xl font-semibold">{child.name}</span>
            </button>
          ))}
          <Link
            href="/student/add-child"
            className="baron-interactive flex h-[208px] w-[160px] flex-col items-center justify-center gap-6 rounded-[36px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-peach)]"
            onClick={() => {
              unlockBaronAudio();
              playBaronSfx("click-select");
            }}
          >
            <img src="/baron/icons/add.svg" alt="" className="size-16" />
            <span className="baron-display text-xl font-semibold">Add</span>
          </Link>
        </div>
        <div className="mt-auto flex items-end justify-between gap-4">
          <Pixel size="md" />
          <Link href="/student/parent" className="baron-interactive mb-2 flex h-[72px] w-[160px] items-center justify-center gap-4 rounded-[20px] bg-[var(--baron-paper)]">
            <img src="/baron/icons/grown-ups.svg" alt="" className="size-8" />
            <span className="text-sm font-black">Grown-ups</span>
          </Link>
        </div>
      </div>
      <div className="relative z-10 flex justify-center pb-2">
        <BaronPrimaryButton
          className="w-[336px] max-w-full"
          disabled={pending || !selected}
          onClick={() =>
            startTransition(async () => {
              await selectBaronChild(selected);
            })
          }
        >
          {pending ? "Loading…" : "Let's play"}
        </BaronPrimaryButton>
      </div>
    </div>
  );
};

export const AddChildView = () => {
  const router = useRouter();
  const { addChild } = useBaronFamily();
  const [name, setName] = useState("Maya");
  const [avatarId, setAvatarId] = useState(avatarChoices[0].id);
  const [colourId, setColourId] = useState(colourChoices[0].id);
  const avatar = avatarChoices.find((a) => a.id === avatarId) || avatarChoices[0];
  const colour = colourChoices.find((c) => c.id === colourId) || colourChoices[0];
  const canSave = name.trim().length >= 2;

  const save = () => {
    if (!canSave) return;
    const id = `child-${Date.now()}`;
    addChild({
      id,
      name: name.trim(),
      avatar: avatar.src,
      colour: colour.hex,
      stars: 0,
    });
    router.push("/student/who");
  };

  return (
    <div className="flex flex-1 flex-col gap-6">
      <BaronPageHeader
        title="Add a child"
        backHref="/student/who"
        speakText="Add a child. Type a name, pick an avatar, and choose a colour."
      />
      <div className="relative z-10 grid flex-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col gap-4">
          <section className="rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)]/70 p-5 shadow-[0_5px_0_0_var(--baron-shadow)]">
            <h2 className="baron-display text-2xl font-semibold">1 · Name</h2>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-3 w-full rounded-[20px] border-2 border-[var(--baron-midnight)] bg-white px-4 py-4 text-base font-black"
              placeholder="Explorer name"
              maxLength={20}
            />
          </section>

          <section className="rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-mint)]/80 p-5 shadow-[0_5px_0_0_var(--baron-shadow)]">
            <h2 className="baron-display text-2xl font-semibold">2 · Avatar</h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {avatarChoices.map((choice) => {
                const selected = avatarId === choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => setAvatarId(choice.id)}
                    className={cn(
                      "baron-interactive relative rounded-[24px] border-2 border-[var(--baron-midnight)] bg-white p-3",
                      selected && "border-[4px] border-[var(--baron-sunshine)] bg-[var(--baron-sunshine)]",
                    )}
                  >
                    <img src={choice.src} alt="" className="size-20 object-contain md:size-24" />
                    {selected ? (
                      <span className="absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full bg-[#64a98c] text-white">
                        <img src="/baron/icons/check.svg" alt="" className="size-4" />
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-peach)]/90 p-5 shadow-[0_5px_0_0_var(--baron-shadow)]">
            <h2 className="baron-display text-2xl font-semibold">3 · Colour</h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {colourChoices.map((choice) => {
                const selected = colourId === choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => setColourId(choice.id)}
                    className={cn(
                      "baron-interactive flex size-14 items-center justify-center rounded-[18px] border-2 border-[var(--baron-midnight)] md:size-16",
                      selected && "border-[3px]",
                    )}
                    style={{ backgroundColor: choice.hex }}
                    aria-label={choice.label}
                  >
                    {selected ? <img src="/baron/icons/check.svg" alt="" className="size-6" /> : null}
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 rounded-[32px] p-6" style={{ backgroundColor: `${colour.hex}99` }}>
          <div className="relative">
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-sm font-black shadow">
              That&apos;s me!
            </div>
            <div
              className="flex size-40 items-center justify-center rounded-[28px] border-[3px] border-[var(--baron-midnight)] md:size-48"
              style={{ backgroundColor: colour.hex }}
            >
              <img src={avatar.src} alt="" className="size-32 object-contain md:size-36" />
            </div>
          </div>
          <p className="baron-display text-[22px] font-semibold">{name.trim() || "Explorer"}</p>
          <Pixel size="md" />
        </div>
      </div>
      <div className="relative z-10 flex justify-center pb-2">
        <BaronPrimaryButton className="w-[280px]" disabled={!canSave} onClick={save}>
          Done
        </BaronPrimaryButton>
      </div>
    </div>
  );
};

/**
 * In-lesson path — Figma “My adventure”.
 * Labels match the design; each stop opens the matching Hello Computer stage.
 */
const adventureStops = [
  {
    id: "watch" as const,
    label: "Hello",
    href: stagePath("hello-computer", "watch"),
    deco: "/baron/icons/star.svg",
    sound: "click-soft" as const,
  },
  {
    id: "tap-computer" as const,
    label: "Point",
    href: stagePath("hello-computer", "tap-computer"),
    deco: "/baron/icons/star.svg",
    sound: "tap" as const,
  },
  {
    id: "draw-computer" as const,
    label: "Click",
    href: stagePath("hello-computer", "draw-computer"),
    deco: "/baron/icons/pointer.svg",
    sound: "pop" as const,
  },
  {
    id: "star-time" as const,
    label: "Draw",
    href: stagePath("hello-computer", "star-time"),
    deco: "/baron/icons/pencil.svg",
    sound: "star" as const,
  },
  {
    id: "quiz" as const,
    label: "Create",
    href: stagePath("hello-computer", "quiz"),
    deco: "/baron/icons/map.svg",
    sound: "pages" as const,
  },
];

export const MyAdventureView = () => {
  const { progress, stageState, currentStage, canEnter, childId } = useBaronLearning();
  const { children } = useBaronFamily();
  const child = children.find((c) => c.id === childId) || children[0];

  const continueHref = useMemo(() => {
    if (progress.lessonComplete) return "/student/certificate";
    return stagePath("hello-computer", currentStage as never);
  }, [currentStage, progress.lessonComplete]);

  // Stagger stops along the winding path (no overlap)
  const stopSpots = [
    { left: "8%", top: "58%" },
    { left: "28%", top: "42%" },
    { left: "48%", top: "34%" },
    { left: "68%", top: "40%" },
    { left: "86%", top: "28%" },
  ];

  return (
    <div className="relative z-10 flex flex-1 flex-col gap-3">
      <BaronPageHeader
        title="My adventure"
        backHref="/student"
        speakText="My adventure. Look how far you have come in this lesson. Keep exploring!"
      />

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <img
            src={child?.avatar || "/baron/avatars/maya-lg.svg"}
            alt=""
            className="size-14 rounded-full border-2 border-[var(--baron-midnight)] bg-white object-contain"
          />
          {progress.completedStages.length > 0 ? (
            <span className="absolute -bottom-1 -right-1 flex size-6 items-center justify-center rounded-full bg-[var(--baron-mint)] border-2 border-[var(--baron-midnight)]">
              <img src="/baron/icons/check.svg" alt="" className="size-3.5" />
            </span>
          ) : null}
        </div>
        <div className="flex items-center gap-2 rounded-[18px] bg-white/90 px-3 py-2 shadow-[0_3px_0_rgba(38,52,81,0.08)]">
          <img src="/baron/icons/star.svg" alt="" className="size-7" />
          <span className="baron-display text-xl font-semibold md:text-2xl">{progress.stars} stars</span>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-5xl flex-1">
        <div className="relative min-h-[400px] md:min-h-[460px]">
          {/* Path sits in clear space above the footer — no overlap with CTA */}
          <svg
            className="pointer-events-none absolute inset-x-[2%] top-[18%] h-[58%] w-[96%]"
            viewBox="0 0 100 40"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              d="M4 32 C 18 28, 22 18, 32 16 S 48 10, 52 14 S 68 22, 72 18 S 88 8, 96 10"
              fill="none"
              stroke="#F7F1E4"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M4 32 C 18 28, 22 18, 32 16 S 48 10, 52 14 S 68 22, 72 18 S 88 8, 96 10"
              fill="none"
              stroke="white"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>

          {adventureStops.map((stop, index) => {
            const state = stageState(stop.id);
            const open = canEnter(stop.id) || state !== "locked" || progress.lessonComplete;
            const done = state === "done" || (stop.id === "quiz" && progress.lessonComplete);
            const current =
              state === "current" ||
              (!done && open && !progress.lessonComplete && currentStage === stop.id);
            const spot = stopSpots[index];
            return (
              <div
                key={stop.id}
                className="absolute z-10 flex w-[76px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 md:w-[92px]"
                style={{ left: spot.left, top: spot.top }}
              >
                <img
                  src={done || current ? "/baron/icons/star.svg" : stop.deco}
                  alt=""
                  className="h-7 w-7 object-contain opacity-90 md:h-8 md:w-8"
                />
                {open ? (
                  <Link
                    href={stop.href}
                    onClick={() => {
                      unlockBaronAudio();
                      playBaronSfx(stop.sound);
                    }}
                    className={cn(
                      "baron-interactive flex size-14 items-center justify-center border-[3px] border-[var(--baron-midnight)] md:size-16",
                      done && "rounded-full bg-[var(--baron-mint)]",
                      current && !done && "rounded-[18px] bg-[var(--baron-blueberry)] shadow-[0_5px_0_0_var(--baron-shadow)]",
                      !done && !current && "rounded-[18px] bg-white",
                    )}
                    aria-label={`${stop.label}, ${done ? "finished" : current ? "play here" : "open"}`}
                  >
                    {done ? (
                      <img src="/baron/icons/check.svg" alt="" className="size-7" />
                    ) : (
                      <img src="/baron/icons/pointer.svg" alt="" className="size-7" />
                    )}
                  </Link>
                ) : (
                  <div
                    className="flex size-14 items-center justify-center rounded-[18px] border-[3px] border-[var(--baron-midnight)] bg-[#e6e9ef] md:size-16"
                    aria-label={`${stop.label}, locked`}
                  >
                    <img src="/baron/icons/lock.svg" alt="" className="size-7 opacity-70" />
                  </div>
                )}
                <span className="baron-display rounded-full bg-white/80 px-2 text-center text-base font-semibold leading-tight md:text-lg">
                  {stop.label}
                </span>
              </div>
            );
          })}

          <div className="absolute bottom-16 left-2 z-10 flex items-end gap-2 md:bottom-14 md:left-4 md:gap-3">
            <Pixel size="md" interactive={false} />
            <img src="/baron/devices/computer.svg" alt="" className="mb-2 size-12 md:size-14" />
          </div>

          <div className="absolute bottom-16 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 md:bottom-14">
            <div className="flex items-center gap-2 rounded-[16px] border-2 border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] px-3 py-1.5">
              <img src="/baron/icons/pointer.svg" alt="" className="size-5" />
              <span className="text-sm font-black">Computer explorer</span>
            </div>
            <p className="baron-display text-xl font-semibold md:text-[22px]">Look how far!</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex justify-center pb-1">
        <BaronPrimaryButton href={continueHref} className="w-[300px] max-w-full">
          Keep exploring
        </BaronPrimaryButton>
      </div>
    </div>
  );
};

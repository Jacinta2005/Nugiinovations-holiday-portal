"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { clearBaronChild, selectBaronChild, signOut } from "@/lib/portal/actions";
import { avatarChoices, colourChoices, stagePath } from "@/lib/portal/baron-curriculum";
import { useBaronFamily } from "@/components/baron/BaronFamilyState";
import { useBaronLearning } from "@/components/baron/BaronLearningState";
import { BaronPageHeader, BaronPrimaryButton, BaronSecondaryButton, BaronHeaderActions } from "@/components/baron/BaronControls";
import { Pixel } from "@/components/baron/Pixel";
import { playBaronSfx, unlockBaronAudio } from "@/lib/portal/baron-audio";
import { cn } from "@/lib/utils";

export const WhoPlayingView = () => {
  const { children, removeChild } = useBaronFamily();
  const [selected, setSelected] = useState(children[0]?.id || "maya");
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [pending, startTransition] = useTransition();
  const selectedChild = children.find((child) => child.id === selected) || children[0];

  useEffect(() => {
    if (!children.some((child) => child.id === selected) && children[0]) {
      setSelected(children[0].id);
    }
  }, [children, selected]);

  const onRemove = () => {
    if (!selectedChild) return;
    if (children.length <= 1) {
      setConfirmRemove(false);
      return;
    }
    unlockBaronAudio();
    playBaronSfx("click-soft");
    const next = removeChild(selectedChild.id);
    setConfirmRemove(false);
    if (next) setSelected(next.id);
    startTransition(async () => {
      await clearBaronChild();
    });
  };

  return (
    <div className="relative z-10 flex flex-1 flex-col">
      {/* Header — Back | centered title | speaker */}
      <div className="relative flex h-[56px] w-full items-center">
        <form action={signOut} className="relative z-10">
          <BaronSecondaryButton type="submit" className="w-[112px]">
            Back
          </BaronSecondaryButton>
        </form>
        <h1 className="pointer-events-none absolute inset-x-0 text-center baron-display text-2xl font-semibold text-[var(--baron-midnight)] md:text-[28px]">
          Who&apos;s playing?
        </h1>
        <BaronHeaderActions
          className="relative z-10 ml-auto"
          speakerText="Who's playing? Pick your explorer. Grown-ups can edit or remove a child."
        />
      </div>

      {/* Profile cards */}
      <div className="flex flex-1 flex-col items-center justify-center gap-6 py-4 md:gap-8">
        <div className="flex w-full max-w-4xl flex-wrap items-stretch justify-center gap-4 md:gap-6">
          {children.map((child) => {
            const isSelected = selected === child.id;
            return (
              <button
                key={child.id}
                type="button"
                onClick={() => {
                  unlockBaronAudio();
                  playBaronSfx("pop");
                  setSelected(child.id);
                  setConfirmRemove(false);
                }}
                className={cn(
                  "baron-interactive flex h-[248px] w-[168px] flex-col items-center justify-center gap-4 rounded-[32px] border-[3px] border-[var(--baron-midnight)] px-4 py-5 shadow-[0_5px_0_0_var(--baron-shadow)] md:h-[280px] md:w-[196px] md:rounded-[36px]",
                  isSelected ? "bg-[var(--baron-sunshine)]" : "bg-[var(--baron-mint)]",
                )}
                style={!isSelected && child.colour ? { backgroundColor: child.colour } : undefined}
                aria-pressed={isSelected}
                aria-label={child.name}
              >
                <div className="relative">
                  <div
                    className={cn(
                      "flex size-[112px] items-center justify-center overflow-hidden rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-white md:size-[128px]",
                      isSelected && "border-[3px]",
                    )}
                  >
                    <img src={child.avatar} alt="" className="size-[88%] object-contain" />
                  </div>
                  {isSelected ? (
                    <span className="absolute -bottom-1.5 -right-1.5 flex size-9 items-center justify-center rounded-full border-[2.5px] border-[var(--baron-midnight)] bg-[#64A98C] md:size-10">
                      <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
                        <path
                          d="M5 12.5 L10 17.5 L19 7"
                          stroke="white"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  ) : null}
                </div>
                <span className="baron-display text-xl font-semibold text-[var(--baron-midnight)] md:text-2xl">
                  {child.name}
                </span>
              </button>
            );
          })}

          <Link
            href="/student/add-child"
            className="baron-interactive flex h-[248px] w-[168px] flex-col items-center justify-center gap-4 rounded-[32px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-peach)] px-4 py-5 shadow-[0_5px_0_0_var(--baron-shadow)] md:h-[280px] md:w-[196px] md:rounded-[36px]"
            onClick={() => {
              unlockBaronAudio();
              playBaronSfx("click-select");
            }}
            aria-label="Add a child"
          >
            <img src="/baron/icons/add.svg" alt="" className="size-16 md:size-20" />
            <span className="baron-display text-xl font-semibold text-[var(--baron-midnight)] md:text-2xl">Add</span>
          </Link>
        </div>

        {selectedChild ? (
          <div className="flex flex-col items-center gap-3">
            {confirmRemove ? (
              <>
                <p className="text-center text-sm font-bold text-[var(--baron-midnight)]">
                  {children.length <= 1
                    ? "Keep at least one explorer."
                    : `Remove ${selectedChild.name}?`}
                </p>
                <div className="flex items-center justify-center gap-3">
                  {children.length > 1 ? (
                    <button
                      type="button"
                      className="baron-btn-primary !h-12 min-w-[148px] px-5 text-sm"
                      onClick={onRemove}
                    >
                      Yes, remove
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="baron-btn-secondary !h-12 min-w-[120px] px-5 text-sm"
                    onClick={() => {
                      unlockBaronAudio();
                      playBaronSfx("click-soft");
                      setConfirmRemove(false);
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center gap-3">
                <Link
                  href={`/student/add-child?edit=${selectedChild.id}`}
                  className="baron-btn-secondary inline-flex !h-12 items-center justify-center px-5 text-sm font-black"
                  onClick={() => {
                    unlockBaronAudio();
                    playBaronSfx("click-soft");
                  }}
                >
                  Edit {selectedChild.name}
                </Link>
                <button
                  type="button"
                  className="baron-btn-secondary !h-12 px-5 text-sm"
                  onClick={() => {
                    unlockBaronAudio();
                    playBaronSfx("click-soft");
                    setConfirmRemove(true);
                  }}
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        ) : null}
      </div>

      {/* Footer — Pixel · Let's play · Grown-ups */}
      <div className="relative flex min-h-[120px] items-end justify-between gap-3 pb-1 md:min-h-[140px]">
        <div className="mb-1 shrink-0">
          <Pixel size="md" className="!h-[150px] !w-[160px] md:!h-[176px] md:!w-[186px]" />
        </div>

        <div className="absolute inset-x-0 bottom-2 flex justify-center pointer-events-none">
          <div className="pointer-events-auto">
            <BaronPrimaryButton
              className="h-[56px] w-[min(100%,320px)] text-lg md:w-[336px]"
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

        <Link
          href="/student/parent"
          className="baron-interactive relative z-10 mb-3 flex h-[56px] shrink-0 items-center justify-center gap-3 rounded-[18px] border-2 border-[var(--baron-pebble)] bg-white px-4 shadow-[0_5px_0_0_rgba(38,52,81,0.08)] md:h-[64px] md:gap-4 md:px-5"
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx("click-soft");
          }}
        >
          <img src="/baron/icons/grown-ups.svg" alt="" className="size-7 md:size-8" />
          <span className="text-sm font-black text-[var(--baron-midnight)] md:text-base">Grown-ups</span>
        </Link>
      </div>
    </div>
  );
};

export const AddChildView = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");
  const { children, addChild, updateChild } = useBaronFamily();
  const editing = children.find((child) => child.id === editId) || null;

  const initialAvatar =
    avatarChoices.find((choice) => choice.src === editing?.avatar)?.id || avatarChoices[0].id;
  const initialColour =
    colourChoices.find((choice) => choice.hex.toLowerCase() === editing?.colour?.toLowerCase())?.id ||
    colourChoices[0].id;

  const [name, setName] = useState(editing?.name || "Maya");
  const [avatarId, setAvatarId] = useState(initialAvatar);
  const [colourId, setColourId] = useState(initialColour);

  useEffect(() => {
    if (!editing) return;
    setName(editing.name);
    setAvatarId(avatarChoices.find((choice) => choice.src === editing.avatar)?.id || avatarChoices[0].id);
    setColourId(
      colourChoices.find((choice) => choice.hex.toLowerCase() === editing.colour?.toLowerCase())?.id ||
        colourChoices[0].id,
    );
  }, [editing]);

  const avatar = avatarChoices.find((a) => a.id === avatarId) || avatarChoices[0];
  const colour = colourChoices.find((c) => c.id === colourId) || colourChoices[0];
  const canSave = name.trim().length >= 2;

  const save = () => {
    if (!canSave) return;
    if (editing) {
      updateChild(editing.id, {
        name: name.trim(),
        avatar: avatar.src,
        colour: colour.hex,
      });
    } else {
      const id = `child-${Date.now()}`;
      addChild({
        id,
        name: name.trim(),
        avatar: avatar.src,
        colour: colour.hex,
        stars: 0,
      });
    }
    router.push("/student");
  };

  return (
    <div className="flex flex-1 flex-col gap-6">
      <BaronPageHeader
        title={editing ? "Edit child" : "Add a child"}
        backHref="/student/settings"
        speakText={
          editing
            ? `Edit ${editing.name}. Change the name, avatar, or colour.`
            : "Add a child. Type a name, pick an avatar, and choose a colour."
        }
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
          {editing ? "Save changes" : "Done"}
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

  // Stagger stops along the winding path — leave clear space on the left for Pixel
  const stopSpots = [
    { left: "20%", top: "56%" },
    { left: "38%", top: "40%" },
    { left: "55%", top: "32%" },
    { left: "72%", top: "38%" },
    { left: "88%", top: "26%" },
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

          {/* Pixel sits below-left of the trail — never on top of a stop circle */}
          <div className="pointer-events-none absolute bottom-2 left-1 z-[5] flex w-[120px] flex-col items-center md:bottom-3 md:left-2 md:w-[140px]">
            <Pixel
              size="sm"
              interactive={false}
              className="!h-[110px] !w-[118px] md:!h-[128px] md:!w-[136px]"
            />
            <span className="-mt-1 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-black text-[var(--baron-midnight)] shadow-sm">
              Hello
            </span>
          </div>

          {/* Computer + explorer callout sit together under the path */}
          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-end gap-3 md:bottom-4 md:gap-4">
            <img src="/baron/devices/computer.svg" alt="" className="mb-1 size-12 md:size-14" />
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-2 rounded-[16px] border-2 border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] px-3 py-1.5">
                <img src="/baron/icons/pointer.svg" alt="" className="size-5" />
                <span className="text-sm font-black">Computer explorer</span>
              </div>
              <p className="baron-display text-xl font-semibold md:text-[22px]">Look how far!</p>
            </div>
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

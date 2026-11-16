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
      <div className="relative z-10 flex h-[72px] w-full items-center gap-4 md:gap-6">
        <form action={signOut}>
          <BaronSecondaryButton type="submit" className="w-[144px]">
            Back
          </BaronSecondaryButton>
        </form>
        <h1 className="baron-display min-w-0 flex-1 text-3xl font-semibold md:text-[40px]">Who&apos;s playing?</h1>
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
              <span className="baron-display mt-2 text-[28px] font-semibold">{child.name}</span>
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
            <span className="baron-display text-[28px] font-semibold">Add</span>
          </Link>
        </div>
        <div className="mt-auto flex items-end justify-between gap-4">
          <Pixel size="md" />
          <Link href="/student/parent" className="baron-interactive mb-2 flex h-[72px] w-[160px] items-center justify-center gap-4 rounded-[20px] bg-[var(--baron-paper)]">
            <img src="/baron/icons/grown-ups.svg" alt="" className="size-8" />
            <span className="text-lg font-black">Grown-ups</span>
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
              className="mt-3 w-full rounded-[20px] border-2 border-[var(--baron-midnight)] bg-white px-4 py-4 text-xl font-black"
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
          <p className="baron-display text-[32px] font-semibold">{name.trim() || "Explorer"}</p>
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

const adventureStops = [
  { id: "watch", label: "Hello", href: stagePath("hello-computer", "watch"), icon: "/baron/scenery/tree-1.svg" },
  { id: "tap-computer", label: "Paint", href: stagePath("hello-computer", "tap-computer"), icon: "/baron/icons/star.svg" },
  { id: "draw-computer", label: "Click", href: stagePath("hello-computer", "draw-computer"), icon: "/baron/icons/pointer.svg" },
  { id: "star-time", label: "Draw", href: stagePath("hello-computer", "star-time"), icon: "/baron/icons/star.svg" },
  { id: "treasure-trail", label: "Create", href: stagePath("hello-computer", "treasure-trail"), icon: "/baron/icons/map.svg" },
] as const;

export const MyAdventureView = () => {
  const { progress, stageState, currentStage, canEnter, childId } = useBaronLearning();
  const { children } = useBaronFamily();
  const child = children.find((c) => c.id === childId) || children[0];

  const continueHref = useMemo(() => {
    if (progress.lessonComplete) return "/student/certificate";
    return stagePath("hello-computer", currentStage as never);
  }, [currentStage, progress.lessonComplete]);

  return (
    <div className="flex flex-1 flex-col gap-4">
      <BaronPageHeader
        title="My adventure"
        backHref="/student"
        speakText="My adventure. Look how far you have come. Keep exploring!"
      />
      <div className="relative z-10 flex items-center gap-3">
        <img src={child?.avatar || "/baron/avatars/maya-lg.svg"} alt="" className="size-14 rounded-full border-2 border-[var(--baron-midnight)] bg-white object-contain" />
        <div className="flex items-center gap-2 rounded-[18px] bg-white/80 px-3 py-2">
          <img src="/baron/icons/star.svg" alt="" className="size-7" />
          <span className="baron-display text-2xl font-semibold">{progress.stars} stars</span>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl flex-1">
        <div className="relative min-h-[340px] overflow-hidden rounded-[32px] border-[3px] border-[var(--baron-midnight)]/10 bg-white/25 p-4 md:min-h-[400px] md:p-8">
          <div className="absolute left-[8%] right-[8%] top-[48%] h-6 rounded-full bg-[var(--baron-paper)] opacity-90" />
          <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 pt-8">
            {adventureStops.map((stop, index) => {
              const state = stageState(stop.id);
              const open = canEnter(stop.id) || state !== "locked";
              return (
                <div key={stop.id} className="flex flex-1 flex-col items-center gap-2" style={{ marginTop: index % 2 === 0 ? 0 : 36 }}>
                  {index === 1 || index === 2 ? (
                    <img src="/baron/icons/star.svg" alt="" className="size-6 opacity-70" />
                  ) : (
                    <img src={stop.icon} alt="" className="h-10 w-auto opacity-80" />
                  )}
                  <Link
                    href={open ? stop.href : "#"}
                    onClick={() => {
                      if (!open) return;
                      unlockBaronAudio();
                      playBaronSfx(state === "locked" ? "lock" : "trail");
                    }}
                    className={cn(
                      "baron-interactive flex size-16 items-center justify-center rounded-[22px] border-[3px] border-[var(--baron-midnight)] md:size-20",
                      state === "done" && "rounded-full bg-[var(--baron-mint)]",
                      state === "current" && "bg-[var(--baron-blueberry)] shadow-[0_5px_0_0_var(--baron-shadow)]",
                      state === "locked" && "pointer-events-none bg-[#e6e9ef] opacity-70",
                    )}
                    aria-disabled={!open}
                  >
                    {state === "done" ? (
                      <img src="/baron/icons/check.svg" alt="" className="size-8" />
                    ) : state === "locked" ? (
                      <img src="/baron/icons/lock.svg" alt="" className="size-8" />
                    ) : (
                      <img src="/baron/icons/pointer.svg" alt="" className="size-8" />
                    )}
                  </Link>
                  <span className="baron-display text-lg font-semibold md:text-xl">{stop.label}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-end gap-3">
              <img src="/baron/devices/computer.svg" alt="" className="size-16" />
              <Pixel size="md" />
            </div>
            <p className="baron-display text-2xl font-semibold">Look how far!</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex justify-center pb-2">
        <BaronPrimaryButton href={continueHref} className="w-[300px] max-w-full">
          Keep exploring
        </BaronPrimaryButton>
      </div>
    </div>
  );
};

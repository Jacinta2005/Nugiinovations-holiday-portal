"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { BaronChild } from "@/lib/portal/baron-content";
import { baronStickers, getBaronSticker } from "@/lib/portal/baron-content";
import { useBaronLearning } from "@/components/baron/BaronLearningState";
import {
  BaronPrimaryButton,
  BaronSecondaryButton,
  BaronSpeakerButton,
  BaronTaskNarrator,
} from "@/components/baron/BaronControls";
import { Pixel } from "@/components/baron/Pixel";
import { FunComputer } from "@/components/baron/FunComputer";
import { ConfettiBurst } from "@/components/baron/ConfettiBurst";
import { playBaronSfx, unlockBaronAudio } from "@/lib/portal/baron-audio";
import { cn } from "@/lib/utils";

const closetHats = [
  { id: "party", label: "My hat", icon: "/baron/icons/hat.svg" },
  { id: "leaf", label: "Leaf hat", icon: "/baron/icons/leaf.svg" },
] as const;

const StickerArt = ({ id, unlocked }: { id: string; unlocked: boolean }) => {
  const dim = !unlocked && "opacity-35 grayscale";
  if (id === "computer") {
    return (
      <span className={cn("flex items-center justify-center", dim)}>
        <FunComputer size="sm" interactive={false} />
      </span>
    );
  }
  const sticker = getBaronSticker(id);
  return <img src={sticker.icon} alt="" className={cn("size-14 object-contain md:size-16", dim)} />;
};

export const BaronTreasureView = ({ child }: { child: BaronChild }) => {
  const router = useRouter();
  const { progress, equipHat, advanceAdventure, addSticker, removeSticker } = useBaronLearning();
  const [tab, setTab] = useState<"stickers" | "closet">("stickers");
  const [selectedSticker, setSelectedSticker] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [pickedIcon, setPickedIcon] = useState<string | null>(null);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    advanceAdventure(14);
  }, [advanceAdventure]);

  const isStickerUnlocked = (id: string) => {
    if (progress.removedStickers?.includes(id)) return false;
    if (progress.unlockedStickers.includes(id)) return true;
    // Stage-based unlocks so treasures stay in sync with play
    if (
      id === "computer" &&
      progress.completedStages.some(
        (s) => s.includes("computer") || s === "tap-computer" || s === "draw-computer" || s === "watch",
      )
    ) {
      return true;
    }
    if (id === "star" && (progress.completedStages.includes("star-time") || progress.completedStages.includes("star"))) {
      return true;
    }
    if (id === "butterfly" && (progress.completedStages.includes("treasure-trail") || progress.teamPetals > 1)) {
      return true;
    }
    if (id === "hat" && progress.unlockedHats.includes("party")) return true;
    if (id === "trophy" && progress.lessonComplete) return true;
    if (id === "leaf" && progress.unlockedHats.includes("leaf")) return true;
    return false;
  };

  const bookStickers = useMemo(() => {
    const unlockedIds = baronStickers
      .map((sticker) => sticker.id)
      .filter((id) => isStickerUnlocked(id));
    // Keep catalog order, but always include every unlocked sticker
    const ordered = baronStickers.filter((sticker) => unlockedIds.includes(sticker.id));
    return ordered;
  }, [progress.unlockedStickers, progress.removedStickers, progress.completedStages, progress.unlockedHats, progress.lessonComplete, progress.teamPetals]);

  const availableToAdd = useMemo(
    () => baronStickers.filter((sticker) => !isStickerUnlocked(sticker.id)),
    [progress.unlockedStickers, progress.removedStickers, progress.completedStages, progress.unlockedHats, progress.lessonComplete, progress.teamPetals],
  );

  const openAdd = () => {
    unlockBaronAudio();
    playBaronSfx("click-select");
    setPickedIcon(availableToAdd[0]?.id || null);
    setJustAdded(false);
    setAdding(true);
  };

  const saveSticker = () => {
    if (!pickedIcon) return;
    addSticker(pickedIcon);
    unlockBaronAudio();
    playBaronSfx("sparkle");
    setJustAdded(true);
    setSelectedSticker(pickedIcon);
    setAdding(false);
  };

  const speakText =
    tab === "stickers"
      ? `My treasures. Sticker book for ${child.name}. Tap a sticker, or add a new icon sticker.`
      : `My treasures. Avatar closet for ${child.name}. Pick a hat if you have unlocked one.`;

  return (
    <div className="relative z-10 flex flex-1 flex-col">
      {justAdded ? <ConfettiBurst active count={48} /> : null}

      <div className="relative flex h-[56px] w-full shrink-0 items-center">
        <BaronSecondaryButton href="/student" className="relative z-10 w-[112px]">
          Back
        </BaronSecondaryButton>
        <h1 className="pointer-events-none absolute inset-x-0 text-center baron-display text-2xl font-semibold text-[var(--baron-midnight)] md:text-[28px]">
          My treasures
        </h1>
        <div className="relative z-10 ml-auto">
          <BaronSpeakerButton />
        </div>
        <BaronTaskNarrator text={speakText} onceKey={`my-treasures::${child.id}::${tab}`} />
      </div>

      <div className="flex flex-wrap justify-center gap-3 py-3 md:gap-4 md:py-4">
        <button
          type="button"
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx("pages");
            setTab("stickers");
          }}
          className={cn(
            "baron-interactive flex items-center gap-2 rounded-[22px] border-[3px] border-[var(--baron-midnight)] px-5 py-3 font-black shadow-[0_4px_0_0_var(--baron-shadow)] md:px-6",
            tab === "stickers" ? "bg-[var(--baron-sunshine)]" : "bg-white",
          )}
        >
          <img src="/baron/icons/book.svg" alt="" className="size-6" />
          Sticker book
        </button>
        <button
          type="button"
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx("coins");
            setTab("closet");
          }}
          className={cn(
            "baron-interactive flex items-center gap-2 rounded-[22px] border-[3px] border-[var(--baron-midnight)] px-5 py-3 font-black shadow-[0_4px_0_0_var(--baron-shadow)] md:px-6",
            tab === "closet" ? "bg-[var(--baron-sunshine)]" : "bg-white",
          )}
        >
          <img src="/baron/icons/avatar-bust.svg" alt="" className="size-6" />
          Avatar closet
        </button>
      </div>

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-6 px-1 py-2 md:flex-row md:items-start md:gap-8 md:py-4">
        <div className="w-full max-w-xl rounded-[32px] border-[3px] border-[var(--baron-midnight)] bg-white p-4 shadow-[0_5px_0_0_rgba(38,52,81,0.08)] md:p-5">
          {tab === "stickers" ? (
            <div className="flex flex-col gap-4">
              <div className="max-h-[320px] overflow-y-auto overscroll-contain pr-1 md:max-h-[380px]">
                <div className="grid grid-cols-3 gap-3 md:gap-4">
                  {bookStickers.map((sticker) => {
                    const selected = selectedSticker === sticker.id;
                    return (
                      <button
                        key={sticker.id}
                        type="button"
                        onClick={() => {
                          unlockBaronAudio();
                          playBaronSfx("pop");
                          setConfirmRemove(false);
                          setSelectedSticker((cur) => (cur === sticker.id ? null : sticker.id));
                        }}
                        className={cn(
                          "baron-interactive relative flex aspect-square items-center justify-center rounded-[22px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] md:rounded-[26px]",
                          selected && "ring-4 ring-[var(--baron-blueberry)]",
                        )}
                        aria-label={sticker.label}
                        aria-pressed={selected}
                      >
                        <StickerArt id={sticker.id} unlocked />
                      </button>
                    );
                  })}

                  {availableToAdd.length > 0 ? (
                    <button
                      type="button"
                      onClick={openAdd}
                      className="baron-interactive relative flex aspect-square flex-col items-center justify-center gap-2 rounded-[22px] border-[3px] border-dashed border-[var(--baron-midnight)] bg-[var(--baron-paper)] md:rounded-[26px]"
                      aria-label="Add a sticker"
                    >
                      <img src="/baron/icons/add.svg" alt="" className="size-10 md:size-12" />
                      <span className="text-xs font-black text-[var(--baron-midnight)]">Add</span>
                    </button>
                  ) : null}
                </div>
              </div>

              {selectedSticker ? (
                <div className="flex shrink-0 flex-col items-center gap-3">
                  <p className="text-center text-sm font-black text-[var(--baron-midnight)]">
                    {getBaronSticker(selectedSticker).label}
                  </p>
                  <button
                    type="button"
                    className="baron-btn-secondary !h-11 px-4 text-sm"
                    onClick={() => {
                      unlockBaronAudio();
                      playBaronSfx("click-soft");
                      setConfirmRemove(true);
                    }}
                  >
                    Remove sticker
                  </button>
                </div>
              ) : (
                <p className="shrink-0 text-center text-sm font-bold text-[#788295]">
                  Tap a sticker, or add a new icon to your book.
                </p>
              )}

              {availableToAdd.length > 0 ? (
                <div className="flex shrink-0 justify-center">
                  <BaronPrimaryButton className="!h-12 px-5 text-sm" onClick={openAdd}>
                    Add sticker
                  </BaronPrimaryButton>
                </div>
              ) : (
                <p className="shrink-0 text-center text-sm font-bold text-[#788295]">Your sticker book is full of icons!</p>
              )}
            </div>
          ) : (
            <div className="flex min-h-[220px] flex-col items-center justify-center gap-5 py-4">
              <p className="baron-display text-xl font-semibold text-[var(--baron-midnight)]">Pick a hat</p>
              <div className="flex flex-wrap justify-center gap-4">
                {closetHats.map((hat) => {
                  const unlocked = progress.unlockedHats.includes(hat.id);
                  const equipped = progress.equippedHat === hat.id;
                  return (
                    <button
                      key={hat.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => {
                        if (!unlocked) return;
                        unlockBaronAudio();
                        playBaronSfx("sparkle");
                        equipHat(equipped ? null : hat.id);
                      }}
                      className={cn(
                        "relative flex size-28 flex-col items-center justify-center rounded-[24px] border-[3px] border-[var(--baron-midnight)] md:size-32",
                        unlocked ? "baron-interactive bg-[var(--baron-sunshine)]" : "cursor-default bg-[#e8eaef]",
                        equipped && "ring-4 ring-[var(--baron-blueberry)]",
                      )}
                      aria-label={unlocked ? hat.label : `${hat.label}, locked`}
                    >
                      <img
                        src={hat.icon}
                        alt=""
                        className={cn("size-14 object-contain", !unlocked && "opacity-35 grayscale")}
                      />
                      {!unlocked ? (
                        <img src="/baron/icons/lock.svg" alt="" className="absolute right-2 top-2 size-5" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
              <p className="max-w-xs text-center text-sm font-extrabold text-[#788295]">
                Finish Star time to unlock hats for {child.name}.
              </p>
            </div>
          )}
        </div>

        <div className="flex shrink-0 flex-col items-center gap-4 md:w-[160px]">
          <div className="relative">
            <div className="flex size-[112px] items-center justify-center overflow-hidden rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] md:size-[120px]">
              <img src={child.avatar} alt="" className="size-[88%] object-contain" />
            </div>
            <span className="absolute -bottom-1.5 -right-1.5 flex size-9 items-center justify-center rounded-full border-[2.5px] border-[var(--baron-midnight)] bg-[#64A98C]">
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
          </div>
          <p className="baron-display text-lg font-semibold text-[var(--baron-midnight)]">{child.name}</p>

          <div className="flex gap-3">
            {closetHats.map((hat) => {
              const unlocked = progress.unlockedHats.includes(hat.id);
              const equipped = progress.equippedHat === hat.id;
              return (
                <button
                  key={`side-${hat.id}`}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => {
                    if (!unlocked) return;
                    unlockBaronAudio();
                    playBaronSfx("sparkle");
                    equipHat(equipped ? null : hat.id);
                    setTab("closet");
                  }}
                  className={cn(
                    "relative flex size-16 items-center justify-center rounded-[18px] border-[3px] border-[var(--baron-midnight)] md:size-[72px]",
                    unlocked ? "baron-interactive bg-[var(--baron-sunshine)]" : "cursor-default bg-[#e8eaef]",
                    equipped && "ring-4 ring-[var(--baron-blueberry)]",
                  )}
                  aria-label={unlocked ? hat.label : `${hat.label}, locked`}
                >
                  <img
                    src={hat.icon}
                    alt=""
                    className={cn("size-9 object-contain", !unlocked && "opacity-35 grayscale")}
                  />
                  {!unlocked ? (
                    <img src="/baron/icons/lock.svg" alt="" className="absolute right-1 top-1 size-4" />
                  ) : null}
                </button>
              );
            })}
          </div>

          <p className="baron-display text-base font-semibold text-[var(--baron-midnight)]">My hat</p>

          <Pixel size="sm" interactive={false} className="mt-1 !h-[100px] !w-[106px] md:!h-[120px] md:!w-[128px]" />
        </div>
      </div>

      <div className="flex shrink-0 justify-center pb-3 pt-2">
        <BaronPrimaryButton
          className="h-[56px] w-[min(100%,280px)] text-lg md:w-[300px]"
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx("success");
            router.push("/student");
          }}
        >
          Done
        </BaronPrimaryButton>
      </div>

      {adding ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[var(--baron-midnight)]/35 p-4 sm:items-center">
          <div className="w-full max-w-lg rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-paper)] p-5 shadow-[0_8px_0_0_var(--baron-shadow)] md:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="baron-display text-2xl font-semibold">Add a sticker</h2>
              <button
                type="button"
                className="baron-btn-secondary !h-11 px-4 text-sm"
                onClick={() => {
                  unlockBaronAudio();
                  playBaronSfx("click-soft");
                  setAdding(false);
                }}
              >
                Close
              </button>
            </div>
            <p className="mt-2 text-sm font-bold text-[#788295]">Pick an icon to stick in your book.</p>

            <div className="mt-4 grid max-h-[50vh] grid-cols-3 gap-3 overflow-y-auto sm:grid-cols-4">
              {availableToAdd.map((sticker) => {
                const active = pickedIcon === sticker.id;
                return (
                  <button
                    key={sticker.id}
                    type="button"
                    onClick={() => {
                      unlockBaronAudio();
                      playBaronSfx("pop");
                      setPickedIcon(sticker.id);
                    }}
                    className={cn(
                      "baron-interactive flex flex-col items-center gap-2 rounded-[20px] border-[3px] bg-white px-2 py-3",
                      active ? "border-[var(--baron-sunshine)] bg-[var(--baron-sunshine)]/50" : "border-[var(--baron-midnight)]",
                    )}
                    aria-label={sticker.label}
                    aria-pressed={active}
                  >
                    <StickerArt id={sticker.id} unlocked />
                    <span className="text-center text-[11px] font-black leading-tight">{sticker.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex justify-center">
              <BaronPrimaryButton className="min-w-[200px]" disabled={!pickedIcon} onClick={saveSticker}>
                Stick it in
              </BaronPrimaryButton>
            </div>
          </div>
        </div>
      ) : null}

      {confirmRemove && selectedSticker ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--baron-midnight)]/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="remove-sticker-title"
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx("click-soft");
            setConfirmRemove(false);
          }}
        >
          <div
            className="w-full max-w-sm rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-white p-5 shadow-[0_8px_0_0_var(--baron-shadow)] md:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto flex size-24 items-center justify-center rounded-[22px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)]">
              <StickerArt id={selectedSticker} unlocked />
            </div>
            <h2
              id="remove-sticker-title"
              className="baron-display mt-4 text-center text-2xl font-semibold text-[var(--baron-midnight)]"
            >
              Remove sticker?
            </h2>
            <p className="mt-2 text-center text-sm font-bold text-[#788295]">
              Take {getBaronSticker(selectedSticker).label} out of your book?
            </p>
            <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <BaronPrimaryButton
                className="!h-12 min-w-[150px] text-sm"
                onClick={() => {
                  unlockBaronAudio();
                  playBaronSfx("click-soft");
                  removeSticker(selectedSticker);
                  setSelectedSticker(null);
                  setConfirmRemove(false);
                }}
              >
                Yes, remove
              </BaronPrimaryButton>
              <button
                type="button"
                className="baron-btn-secondary !h-12 min-w-[150px] text-sm"
                onClick={() => {
                  unlockBaronAudio();
                  playBaronSfx("click-soft");
                  setConfirmRemove(false);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { BaronChild } from "@/lib/portal/baron-content";
import { baronStickers } from "@/lib/portal/baron-content";
import { useBaronLearning } from "@/components/baron/BaronLearningState";
import { BaronPageHeader, BaronPrimaryButton } from "@/components/baron/BaronControls";
import { Pixel } from "@/components/baron/Pixel";
import { playBaronSfx, unlockBaronAudio } from "@/lib/portal/baron-audio";
import { cn } from "@/lib/utils";

const closetHats = [
  { id: "party", label: "My hat", icon: "/baron/icons/chest.svg" },
  { id: "leaf", label: "Leaf hat", icon: "/baron/icons/flower.svg" },
];

export const BaronTreasureView = ({ child }: { child: BaronChild }) => {
  const router = useRouter();
  const { progress, equipHat, advanceAdventure } = useBaronLearning();
  const [tab, setTab] = useState<"stickers" | "closet">("stickers");

  useEffect(() => {
    advanceAdventure(14);
  }, [advanceAdventure]);

  return (
    <div className="flex flex-1 flex-col gap-6">
      <BaronPageHeader title="My treasures" backHref="/student/adventure" speakText="My treasures. Open the chest and sticker book!" />
      <div className="relative z-10 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx("pages");
            setTab("stickers");
          }}
          className={cn(
            "baron-interactive flex items-center gap-2 rounded-full border-2 border-[var(--baron-midnight)] px-5 py-3 font-black",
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
            "baron-interactive flex items-center gap-2 rounded-full border-2 border-[var(--baron-midnight)] px-5 py-3 font-black",
            tab === "closet" ? "bg-[var(--baron-sunshine)]" : "bg-white",
          )}
        >
          <img src={child.avatar} alt="" className="size-6 rounded-full object-cover" />
          Avatar closet
        </button>
      </div>

      {tab === "stickers" ? (
        <div className="relative z-10 mx-auto grid w-full max-w-3xl grid-cols-1 gap-6 lg:grid-cols-[1fr_220px]">
          <div className="grid grid-cols-2 gap-4 rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-white p-5 md:grid-cols-3">
            {baronStickers.map((sticker) => {
              const unlocked = progress.unlockedStickers.includes(sticker.id);
              return (
                <div
                  key={sticker.id}
                  className={cn(
                    "relative flex aspect-square flex-col items-center justify-center rounded-[24px] border-2 border-[var(--baron-midnight)] p-3",
                    unlocked ? "bg-[var(--baron-sunshine)]" : "bg-[#e6e9ef]",
                  )}
                >
                  <img src={sticker.icon} alt="" className={cn("size-14 object-contain", !unlocked && "opacity-40")} />
                  {!unlocked ? (
                    <img src="/baron/icons/lock.svg" alt="" className="absolute bottom-3 size-6" />
                  ) : null}
                </div>
              );
            })}
          </div>
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <img src={child.avatar} alt="" className="size-24 rounded-[24px] border-2 border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] object-contain p-1" />
              <span className="absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full bg-[var(--baron-mint)] border-2 border-[var(--baron-midnight)]">
                <img src="/baron/icons/check.svg" alt="" className="size-4" />
              </span>
            </div>
            <p className="baron-display text-xl font-semibold">{child.name}</p>
            <Pixel size="sm" />
          </div>
        </div>
      ) : (
        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center gap-6 md:flex-row md:items-start md:justify-center">
          <div className="flex gap-3">
            {closetHats.map((hat) => {
              const unlocked = progress.unlockedHats.includes(hat.id);
              const equipped = progress.equippedHat === hat.id;
              return (
                <button
                  key={hat.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => equipHat(equipped ? null : hat.id)}
                  className={cn(
                    "relative flex size-24 items-center justify-center rounded-[24px] border-2 border-[var(--baron-midnight)]",
                    unlocked ? "bg-[var(--baron-sunshine)]" : "bg-[#e6e9ef] opacity-70",
                    equipped && "ring-4 ring-[var(--baron-blueberry)]",
                  )}
                >
                  <img src={hat.icon} alt="" className="size-12 object-contain" />
                  {!unlocked ? <img src="/baron/icons/lock.svg" alt="" className="absolute right-2 top-2 size-5" /> : null}
                </button>
              );
            })}
          </div>
          <div className="flex flex-col items-center gap-3 rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-white p-6">
            <Pixel size="md" />
            <p className="baron-display text-2xl font-semibold">
              {progress.equippedHat ? "My hat" : "Pick a hat"}
            </p>
            <p className="text-center font-extrabold text-[#788295]">
              Finish Star time to unlock hats for {child.name}.
            </p>
          </div>
        </div>
      )}

      <div className="relative z-10 flex justify-center">
        <BaronPrimaryButton onClick={() => router.push("/student")} className="w-[240px]">
          Done
        </BaronPrimaryButton>
      </div>
    </div>
  );
};

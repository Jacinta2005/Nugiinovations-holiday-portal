"use client";

import { BaronPageHeader, BaronPrimaryButton } from "@/components/baron/BaronControls";
import { Pixel } from "@/components/baron/Pixel";

export const BaronBreakView = () => (
  <div className="flex flex-1 flex-col gap-6">
    <BaronPageHeader
      title="Break time"
      backHref="/student"
      speakText="Break time. Stretch, breathe, and rest your eyes. Tap I'm ready when you want to keep learning."
    />
    <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6">
      <Pixel size="lg" />
      <p className="baron-display text-center text-[32px] font-semibold">Stretch and breathe</p>
      <p className="text-center text-lg font-extrabold">Reach up high · Take a calm breath</p>
      <BaronPrimaryButton href="/student">I&apos;m ready</BaronPrimaryButton>
    </div>
  </div>
);

export const BaronOfflineView = () => (
  <div className="flex flex-1 flex-col gap-6">
    <BaronPageHeader
      title="Offline"
      backHref="/student"
      speakText="You are offline. Check your connection, then tap Try again."
    />
    <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6">
      <Pixel size="md" />
      <div className="rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white px-8 py-6 text-center">
        <p className="baron-display text-[32px] font-semibold">No connection</p>
        <p className="mt-2 font-extrabold">Try a drawing while we wait.</p>
      </div>
      <BaronPrimaryButton href="/student">Try again</BaronPrimaryButton>
    </div>
  </div>
);

export const BaronAddChildView = () => (
  <div className="flex flex-1 flex-col gap-6">
    <BaronPageHeader title="Add a child" backHref="/student/who" />
    <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6">
      <div className="w-full max-w-xl space-y-4 rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-6">
        <label className="block">
          <span className="font-black">Child&apos;s name</span>
          <input
            className="mt-2 w-full rounded-[20px] border-2 border-[var(--baron-pebble)] px-4 py-4 font-bold"
            placeholder="Explorer name"
            disabled
          />
        </label>
        <p className="text-sm font-bold text-[#788295]">
          Adding more children will be enabled when accounts go live. Maya, Leo and Sam are ready to play now.
        </p>
      </div>
      <BaronPrimaryButton href="/student/who">Back to Who&apos;s playing</BaronPrimaryButton>
    </div>
  </div>
);

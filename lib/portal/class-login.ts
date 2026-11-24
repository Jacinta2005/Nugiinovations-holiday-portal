import type { ClassTier } from "@/lib/portal/session";

export type ClassArt = "telescope" | "rocket" | "robot";

export const classOrder: ClassTier[] = ["BARON", "VISCOUNT", "EARL"];

export const classSlug: Record<ClassTier, string> = {
  BARON: "baron",
  VISCOUNT: "viscount",
  EARL: "earl",
};

export const classArtSrc: Record<ClassArt, string> = {
  telescope: "/assets/illustrations/Baron-artwork.png",
  rocket: "/assets/illustrations/Viscount-artwork.png",
  robot: "/assets/illustrations/Earl-artwork.png",
};

export const tierFromSlug = (slug: string): ClassTier | null => {
  const match = (Object.entries(classSlug) as [ClassTier, string][]).find(([, value]) => value === slug);
  return match ? match[0] : null;
};

export const classCards: Record<
  ClassTier,
  { title: string; tagline: string; action: string; wash: string; art: ClassArt }
> = {
  BARON: {
    title: "Baron",
    tagline: "Stay curious. Go further.",
    action: "Log in to Baron",
    wash: "bg-[#f8efc4]",
    art: "telescope",
  },
  VISCOUNT: {
    title: "Viscount",
    tagline: "Small steps. Giant leaps.",
    action: "Log in to Viscount",
    wash: "bg-[#ebe3fb]",
    art: "rocket",
  },
  EARL: {
    title: "Earl",
    tagline: "Bright minds. Brilliant ideas.",
    action: "Log in to Earl",
    wash: "bg-[#dff3e6]",
    art: "robot",
  },
};

export const classSignInCopy: Record<
  ClassTier,
  {
    headline: [string, string];
    aside: string;
    footer: string;
    badge: string;
    badgeClass: string;
    welcome: [string, string];
    lead: string;
    art: ClassArt;
  }
> = {
  BARON: {
    headline: ["Stay curious.", "Go further."],
    aside: "A little looking. A sky full of wonder.",
    footer: "Your next little discovery is waiting.",
    badge: "Baron class",
    badgeClass: "bg-[#f8efc4] text-[#8a6a12]",
    welcome: ["Welcome back,", "curious mind!"],
    lead: "Sign in and see what you can find.",
    art: "telescope",
  },
  VISCOUNT: {
    headline: ["Big ideas.", "Bright futures."],
    aside: "A little learning. A lot of possibility.",
    footer: "Your next little win is waiting.",
    badge: "Viscount class",
    badgeClass: "bg-[#efe8fb] text-[#6d5b96]",
    welcome: ["Welcome back,", "bright mind!"],
    lead: "Sign in and let the adventure continue.",
    art: "robot",
  },
  EARL: {
    headline: ["Bright minds.", "Brilliant ideas."],
    aside: "A little learning. A wider horizon.",
    footer: "Your next bold idea is waiting.",
    badge: "Earl class",
    badgeClass: "bg-[#e5f6ec] text-[#1d7a52]",
    welcome: ["Welcome back,", "bold thinker!"],
    lead: "Sign in and take the next step.",
    art: "rocket",
  },
};

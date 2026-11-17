export type BaronChild = {
  id: string;
  name: string;
  avatar: string;
  stars: number;
  selectedBorder?: "sunshine" | "mint";
};

export type BaronLessonStage =
  | "watch"
  | "play"
  | "do"
  | "star"
  | "review"
  | "quiz"
  | "tap-computer"
  | "draw-computer"
  | "star-time"
  | "treasure-trail";

export type BaronStageState = "done" | "current" | "locked";

/** Demo family children for Baron — Maya is the primary explorer. */
export const baronChildren: BaronChild[] = [
  {
    id: "maya",
    name: "Maya",
    avatar: "/baron/avatars/maya-lg.svg",
    stars: 24,
    selectedBorder: "sunshine",
  },
  {
    id: "leo",
    name: "Leo",
    avatar: "/baron/avatars/leo.svg",
    stars: 12,
    selectedBorder: "mint",
  },
  {
    id: "sam",
    name: "Sam",
    avatar: "/baron/avatars/sam.svg",
    stars: 8,
    selectedBorder: "mint",
  },
];

export const getBaronChild = (id?: string | null) =>
  baronChildren.find((child) => child.id === id) || baronChildren[0];

export const baronLesson = {
  id: "hello-computer",
  title: "Lesson 1: Hello, Computer!",
  unitTitle: "Meet the Computer",
  stages: ["watch", "play", "do", "star", "review", "quiz"] as BaronLessonStage[],
  /** Placeholder until real media is supplied. */
  videoSrc: "" as string,
  watchPrompt: "Watch Pixel say hello to the computer.",
  playTitle: "Mouse meadow",
  playPrompt: "Click the glowing spots to practice pointing.",
  doTitle: "Keyboard cove",
  doPrompt: "Tap the sunny keys when they light up.",
  starMessage: "You earned a star!",
  reviewPrompt: "Quick play — match the pictures.",
  quizQuestions: [
    {
      id: "q1",
      prompt: "What do we use to point on the screen?",
      options: ["Mouse", "Speaker", "Printer"],
      answer: 0,
    },
    {
      id: "q2",
      prompt: "Where do letters appear when we type?",
      options: ["Keyboard", "Screen", "Chair"],
      answer: 1,
    },
    {
      id: "q3",
      prompt: "Who cheers you on while you learn?",
      options: ["Pixel", "A cloud", "A shoe"],
      answer: 0,
    },
  ],
};

export const baronWords = [
  { id: "click", label: "Click", hint: "Press the mouse button" },
  { id: "type", label: "Type", hint: "Press keys to make letters" },
  { id: "screen", label: "Screen", hint: "Where pictures appear" },
  { id: "mouse", label: "Mouse", hint: "Helps you point" },
];

export const baronStickers = [
  { id: "star", label: "Sunny star", icon: "/baron/icons/star.svg", unlocked: true },
  { id: "computer", label: "Friendly computer", icon: "/baron/devices/computer.svg", unlocked: true },
  { id: "mouse", label: "Mouse friend", icon: "/baron/devices/mouse.svg", unlocked: true },
  { id: "flower", label: "Garden flower", icon: "/baron/icons/flower.svg", unlocked: false },
  { id: "chest", label: "Treasure chest", icon: "/baron/icons/chest.svg", unlocked: false },
  { id: "map", label: "Adventure map", icon: "/baron/icons/map.svg", unlocked: false },
];

export const baronMilestones = [
  { id: "hello", label: "Hello", state: "done" as BaronStageState },
  { id: "mouse", label: "Mouse", state: "done" as BaronStageState },
  { id: "keys", label: "Keys", state: "current" as BaronStageState },
  { id: "safe", label: "Safe", state: "locked" as BaronStageState },
  { id: "share", label: "Share", state: "locked" as BaronStageState },
];

export const baronPrintables = [
  {
    id: "colour-computer",
    title: "Colour the computer",
    blurb: "Print and colour Pixel’s computer",
    href: "/student/parent/print/colour-computer",
  },
  {
    id: "trace-mouse",
    title: "Trace the mouse path",
    blurb: "Trace the path from mouse to screen",
    href: "/student/parent/print/trace-mouse",
  },
];

export const baronSkills = [
  { id: "point", label: "Pointing", progress: 80 },
  { id: "click", label: "Clicking", progress: 55 },
  { id: "listen", label: "Listening", progress: 70 },
];

export const stagePath = (stage: BaronLessonStage) =>
  `/student/lessons/${baronLesson.id}/${stage}`;

export const defaultStageProgress: Record<BaronLessonStage, BaronStageState> = {
  watch: "current",
  play: "locked",
  do: "locked",
  star: "locked",
  review: "locked",
  quiz: "locked",
  "tap-computer": "locked",
  "draw-computer": "locked",
  "star-time": "locked",
  "treasure-trail": "locked",
};

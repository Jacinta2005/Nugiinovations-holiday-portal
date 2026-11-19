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
  doPrompt: "Find the keyboard, then find the space bar.",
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
      prompt: "Which key makes a space between words?",
      options: ["Space bar", "Mouse", "Star"],
      answer: 0,
    },
    {
      id: "q4",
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

/** Sticker book catalog — kids can unlock / add these icons. */
export const baronStickers = [
  { id: "computer", label: "Friendly computer", icon: "/baron/devices/computer.svg" },
  { id: "star", label: "Sunny star", icon: "/baron/icons/star.svg" },
  { id: "butterfly", label: "Butterfly", icon: "/baron/icons/butterfly.svg" },
  { id: "hat", label: "Party hat", icon: "/baron/icons/hat.svg" },
  { id: "trophy", label: "Trophy", icon: "/baron/icons/trophy.svg" },
  { id: "leaf", label: "Leaf", icon: "/baron/icons/leaf.svg" },
  { id: "flower", label: "Flower", icon: "/baron/icons/flower.svg" },
  { id: "chest", label: "Treasure chest", icon: "/baron/icons/chest.svg" },
  { id: "mouse", label: "Mouse", icon: "/baron/devices/mouse.svg" },
  { id: "keyboard", label: "Keyboard", icon: "/baron/icons/keyboard.svg" },
  { id: "space-bar", label: "Space bar", icon: "/baron/icons/space-bar.svg" },
  { id: "map", label: "Map", icon: "/baron/icons/map.svg" },
  { id: "pencil", label: "Pencil", icon: "/baron/icons/pencil.svg" },
  { id: "book", label: "Book", icon: "/baron/icons/book.svg" },
  { id: "sparkle", label: "Sparkle", icon: "/baron/icons/sparkle-burst.svg" },
  { id: "pointer", label: "Pointer", icon: "/baron/icons/pointer.svg" },
] as const;

export type BaronStickerId = (typeof baronStickers)[number]["id"];

export const getBaronSticker = (id: string) =>
  baronStickers.find((sticker) => sticker.id === id) || baronStickers[1];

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
    title: "Draw a computer",
    blurb: "Print and colour Pixel’s computer",
    href: "/student/parent/print/colour-computer",
  },
  {
    id: "trace-mouse",
    title: "Computer picture words",
    blurb: "Print picture words to practise together",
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

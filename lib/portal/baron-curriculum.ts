/**
 * Baron curriculum + screen registry.
 * Lesson media (video/audio) can be filled later via `media` fields without redesigning UI.
 */

export type BaronScreenId =
  | "who-playing"
  | "add-child"
  | "home"
  | "my-adventure"
  | "island-adventure"
  | "meet-computer"
  | "watch"
  | "tap-computer"
  | "draw-computer"
  | "star-time"
  | "treasure-trail"
  | "quiz"
  | "you-did-it"
  | "picture-words"
  | "my-creations"
  | "my-treasures"
  | "growing-garden"
  | "my-progress"
  | "certificate"
  | "settings"
  | "parent-corner"
  | "parent-progress"
  | "break-time"
  | "welcome-back"
  | "offline"
  | "mouse-meadow"
  | "keyboard-cove"
  | "safety-garden";

export type BaronLessonStageId =
  | "watch"
  | "tap-computer"
  | "draw-computer"
  | "star-time"
  | "treasure-trail"
  | "quiz";

export type BaronLesson = {
  id: string;
  title: string;
  unitTitle: string;
  islandLabel: string;
  /** Optional media — leave empty until assets arrive */
  media: {
    watchVideoSrc?: string;
    watchPosterSrc?: string;
    readAloudSrc?: string;
  };
  stages: {
    id: BaronLessonStageId;
    title: string;
    route: string;
    prompt: string;
  }[];
  quiz: { id: string; prompt: string; options: string[]; answer: number }[];
  pictureWords: { id: string; label: string; hint: string; icon: string }[];
};

export const baronScreens: {
  id: BaronScreenId;
  title: string;
  href: string;
  group: "family" | "journey" | "lesson" | "collection" | "grownup" | "support";
}[] = [
  { id: "who-playing", title: "Who's playing?", href: "/student/who", group: "family" },
  { id: "add-child", title: "Add a child", href: "/student/add-child", group: "family" },
  { id: "home", title: "Home", href: "/student", group: "journey" },
  { id: "my-adventure", title: "My adventure", href: "/student/adventure", group: "journey" },
  { id: "island-adventure", title: "Our island adventure", href: "/student/map", group: "journey" },
  { id: "meet-computer", title: "Meet the Computer", href: "/student/lessons/hello-computer", group: "lesson" },
  { id: "watch", title: "Watch", href: "/student/lessons/hello-computer/watch", group: "lesson" },
  { id: "tap-computer", title: "Tap the Computer", href: "/student/lessons/hello-computer/tap-computer", group: "lesson" },
  { id: "draw-computer", title: "Draw a computer", href: "/student/lessons/hello-computer/draw-computer", group: "lesson" },
  { id: "star-time", title: "Star time", href: "/student/lessons/hello-computer/star-time", group: "lesson" },
  { id: "treasure-trail", title: "Treasure trail", href: "/student/treasure-trail", group: "journey" },
  { id: "quiz", title: "Quiz", href: "/student/lessons/hello-computer/quiz", group: "lesson" },
  { id: "you-did-it", title: "You did it!", href: "/student/lessons/hello-computer/you-did-it", group: "lesson" },
  { id: "mouse-meadow", title: "Mouse meadow", href: "/student/activities/mouse-meadow", group: "lesson" },
  { id: "keyboard-cove", title: "Find the keyboard & space bar", href: "/student/activities/keyboard-cove", group: "lesson" },
  { id: "safety-garden", title: "Safety garden", href: "/student/activities/safety-garden", group: "lesson" },
  { id: "picture-words", title: "Picture words", href: "/student/picture-words", group: "collection" },
  { id: "my-creations", title: "My Creations", href: "/student/creations", group: "collection" },
  { id: "my-treasures", title: "My treasures", href: "/student/chest", group: "collection" },
  { id: "growing-garden", title: "Our growing garden", href: "/student/together", group: "collection" },
  { id: "my-progress", title: "My progress", href: "/student/progress", group: "journey" },
  { id: "certificate", title: "Certificate", href: "/student/certificate", group: "journey" },
  { id: "settings", title: "Settings", href: "/student/settings", group: "grownup" },
  { id: "parent-corner", title: "Parent corner", href: "/student/parent", group: "grownup" },
  { id: "parent-progress", title: "Parent progress", href: "/student/parent/progress", group: "grownup" },
  { id: "break-time", title: "Break time", href: "/student/break", group: "support" },
  { id: "welcome-back", title: "Welcome back", href: "/student/welcome-back", group: "support" },
  { id: "offline", title: "Offline", href: "/student/offline", group: "support" },
];

export const helloComputerLesson: BaronLesson = {
  id: "hello-computer",
  title: "Lesson 1: Hello, Computer!",
  unitTitle: "Meet the Computer",
  islandLabel: "Computer Island",
  media: {
    watchVideoSrc: "",
    watchPosterSrc: "/baron/devices/computer.svg",
    readAloudSrc: "",
  },
  stages: [
    {
      id: "watch",
      title: "Watch",
      route: "/student/lessons/hello-computer/watch",
      prompt: "Watch Pixel say hello to the computer.",
    },
    {
      id: "tap-computer",
      title: "Tap the Computer",
      route: "/student/lessons/hello-computer/tap-computer",
      prompt: "Tap the Computer. Find the friendly computer and tap it.",
    },
    {
      id: "draw-computer",
      title: "Draw a computer",
      route: "/student/lessons/hello-computer/draw-computer",
      prompt: "Draw a friendly computer on the paper.",
    },
    {
      id: "star-time",
      title: "Star time",
      route: "/student/lessons/hello-computer/star-time",
      prompt: "Collect your star for this lesson!",
    },
    {
      id: "quiz",
      title: "Quiz",
      route: "/student/lessons/hello-computer/quiz",
      prompt: "Show what you know.",
    },
  ],
  quiz: [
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
  pictureWords: [
    { id: "computer", label: "Computer", hint: "A machine that helps us learn", icon: "/baron/devices/computer.svg" },
    { id: "keyboard", label: "Keyboard", hint: "Keys that make letters", icon: "/baron/icons/keyboard.svg" },
    { id: "space-bar", label: "Space bar", hint: "The long key that makes a space", icon: "/baron/icons/space-bar.svg" },
    { id: "mouse", label: "Mouse", hint: "Helps you point and click", icon: "/baron/devices/mouse.svg" },
    { id: "screen", label: "Screen", hint: "Where pictures appear", icon: "/baron/devices/computer.svg" },
    { id: "draw", label: "Draw", hint: "Make a picture", icon: "/baron/icons/pencil.svg" },
    { id: "read", label: "Read", hint: "Look at words and pictures", icon: "/baron/icons/book.svg" },
  ],
};

/** Future lessons plug in here — same stage shape. */
export const baronLessons: BaronLesson[] = [helloComputerLesson];

export const getBaronLesson = (id: string) =>
  baronLessons.find((lesson) => lesson.id === id) || helloComputerLesson;

export const stagePath = (lessonId: string, stageId: BaronLessonStageId | "you-did-it") =>
  `/student/lessons/${lessonId}/${stageId}`;

export const islandStops = [
  { id: "hello-computer", label: "Meet the Computer", state: "current" as const },
  { id: "mouse-meadow", label: "Mouse meadow", state: "locked" as const },
  { id: "keyboard-cove", label: "Keyboard cove", state: "locked" as const },
  { id: "safety-garden", label: "Safety garden", state: "locked" as const },
  { id: "word-garden", label: "Picture words", state: "locked" as const },
];

export const avatarChoices = [
  { id: "maya", src: "/baron/avatars/maya-lg.svg", label: "Maya look" },
  { id: "leo", src: "/baron/avatars/leo.svg", label: "Leo look" },
  { id: "sam", src: "/baron/avatars/sam.svg", label: "Sam look" },
];

export const colourChoices = [
  { id: "sunshine", hex: "#FFDA78", label: "Sunshine" },
  { id: "blueberry", hex: "#B6C5FF", label: "Blueberry" },
  { id: "mint", hex: "#BCEBD5", label: "Mint" },
  { id: "peach", hex: "#FFD6C1", label: "Peach" },
];

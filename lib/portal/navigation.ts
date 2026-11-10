export type NavIcon =
  | "home"
  | "learn"
  | "lessons"
  | "tasks"
  | "leaderboard"
  | "progress"
  | "profile"
  | "learners"
  | "review";

export type NavItem = {
  href: string;
  label: string;
  icon: NavIcon;
  match?: string[];
};

export const studentNav: NavItem[] = [
  { href: "/student", label: "Dashboard", icon: "home" },
  { href: "/student/learning", label: "My Learning", icon: "learn" },
  { href: "/student/lessons", label: "Daily Lessons", icon: "lessons", match: ["/student/lessons"] },
  {
    href: "/student/assignments",
    label: "Assignments",
    icon: "tasks",
    match: ["/student/assignments", "/student/practicals"],
  },
  { href: "/student/leaderboard", label: "Leaderboard", icon: "leaderboard" },
  { href: "/student/progress", label: "My Progress", icon: "progress" },
  { href: "/student/profile", label: "Profile and Settings", icon: "profile" },
];

export const studentMobileNav: NavItem[] = [
  { href: "/student", label: "Home", icon: "home" },
  { href: "/student/learning", label: "Learn", icon: "learn" },
  { href: "/student/assignments", label: "Tasks", icon: "tasks", match: ["/student/assignments", "/student/practicals"] },
];

export const studentMoreNav: NavItem[] = [
  { href: "/student/lessons", label: "Daily Lessons", icon: "lessons" },
  { href: "/student/leaderboard", label: "Leaderboard", icon: "leaderboard" },
  { href: "/student/progress", label: "My Progress", icon: "progress" },
  { href: "/student/profile", label: "Profile and Settings", icon: "profile" },
];

export const tutorNav: NavItem[] = [
  { href: "/tutor", label: "Overview", icon: "home" },
  { href: "/tutor/learners", label: "Learners", icon: "learners", match: ["/tutor/learners"] },
  { href: "/tutor/reviews", label: "Assignment review", icon: "review", match: ["/tutor/reviews"] },
];

export const tutorMobileNav: NavItem[] = [
  { href: "/tutor", label: "Home", icon: "home" },
  { href: "/tutor/learners", label: "Learners", icon: "learners", match: ["/tutor/learners"] },
  { href: "/tutor/reviews", label: "Reviews", icon: "review", match: ["/tutor/reviews"] },
];

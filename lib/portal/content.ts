export type CourseId = "word" | "excel" | "powerpoint" | "python";

export type Course = {
  id: CourseId;
  letter: string;
  name: string;
  days: string;
  start: number;
  end: number;
  done: number;
  blurb: string;
  chip: string;
};

export const courses: Course[] = [
  {
    id: "word",
    letter: "W",
    name: "Microsoft Word",
    days: "Days 1–77",
    start: 1,
    end: 77,
    done: 23,
    blurb: "Create, edit and share your ideas.",
    chip: "bg-[#e7f0ff] text-[#2457c5]",
  },
  {
    id: "excel",
    letter: "X",
    name: "Microsoft Excel",
    days: "Days 78–147",
    start: 78,
    end: 147,
    done: 0,
    blurb: "Make numbers tell a story.",
    chip: "bg-[#e5f7ee] text-[#178a56]",
  },
  {
    id: "powerpoint",
    letter: "P",
    name: "Microsoft PowerPoint",
    days: "Days 148–210",
    start: 148,
    end: 210,
    done: 0,
    blurb: "Bring your presentations to life.",
    chip: "bg-[#fff4d8] text-[#9a6b12]",
  },
  {
    id: "python",
    letter: "Py",
    name: "Programming and Python",
    days: "Days 211–364",
    start: 211,
    end: 364,
    done: 0,
    blurb: "Solve problems and build games.",
    chip: "bg-[#e7ecf6] text-[#101d49]",
  },
];

export type LessonStatus = "complete" | "in-progress" | "upcoming";

export type PathwayLesson = {
  day: number;
  title: string;
  meta: string;
  status: LessonStatus;
};

export const wordWeeks = [
  {
    id: "week-3",
    title: "Week 3 · Make your words stand out",
    meta: "Days 15–21 · Formatting practice and weekly review",
    status: "Weekly review complete" as const,
  },
  {
    id: "week-5",
    title: "Week 5 · Create a polished page",
    meta: "Days 29–35 · Illustrative next module",
    status: "Upcoming · Browse lessons" as const,
  },
];

export const weekFourLessons: PathwayLesson[] = [
  { day: 22, title: "Finding your way around Word", meta: "Day 22 · 15 minutes", status: "complete" },
  { day: 23, title: "Select and move text", meta: "Day 23 · 15 minutes", status: "complete" },
  { day: 24, title: "Work shortcut keys", meta: "Day 24 · 15 minutes", status: "in-progress" },
  { day: 25, title: "Practise editing a story", meta: "Day 25 · 15 minutes", status: "upcoming" },
  { day: 26, title: "Format your story", meta: "Day 26 · 15 minutes", status: "upcoming" },
  { day: 27, title: "Put your skills together", meta: "Day 27 · 15 minutes", status: "upcoming" },
  { day: 28, title: "Weekly review", meta: "Day 28 · Weekly review", status: "upcoming" },
];

export const day24Lesson = {
  day: 24,
  week: 4,
  minutes: 15,
  title: "Work shortcut keys",
  crumb: "My Learning / Microsoft Word / Week 4 / Day 24",
  objective: "Use Ctrl+C, Ctrl+V and Ctrl+Z to copy, paste and undo in Microsoft Word.",
  topicTitle: "Work smarter, not harder",
  paragraphs: [
    "A keyboard shortcut lets you do something quickly by pressing keys together. Instead of finding a button each time, you can use your keyboard to copy words, paste them somewhere new or undo a mistake.",
    "Hold down Ctrl, tap the letter, then release both keys. Let's try three useful shortcuts.",
  ],
  shortcuts: [
    { keys: ["Ctrl", "C"], name: "Copy", body: "Keep the selected text ready to use again." },
    { keys: ["Ctrl", "V"], name: "Paste", body: "Place your copied text at the cursor." },
    { keys: ["Ctrl", "Z"], name: "Undo", body: "Take back the last change you made." },
  ],
  overview: "Imagine you've typed “My holiday was wonderful.” You want to use that sentence again.",
  example: "Select → Ctrl+C → Move cursor → Ctrl+V",
  exampleNote: "The sentence appears in its new place. Pasted it twice by mistake? Press Ctrl+Z once to undo the last paste.",
  steps: [
    { title: "Type a short sentence about your holiday.", note: "Try: “I had fun learning something new.”" },
    { title: "Select your sentence and press Ctrl+C.", note: "Your sentence is copied. It stays on the page." },
    { title: "Click on a new line and press Ctrl+V.", note: "Check that a second copy appears." },
    { title: "Press Ctrl+Z to undo your last paste.", note: "The extra sentence disappears. Try pasting it again!" },
  ],
};

export type QuizKind = "choice" | "boolean" | "blank" | "match";

export type QuizQuestion = {
  id: string;
  kind: QuizKind;
  prompt: string;
  help?: string;
  options?: string[];
  answer: string | string[];
  correctNote: string;
  wrongNote: string;
};

export const day24Quiz: QuizQuestion[] = [
  {
    id: "q1",
    kind: "choice",
    prompt: "Which shortcut copies selected text?",
    help: "You want the words ready to use again.",
    options: ["Ctrl+C", "Ctrl+V", "Ctrl+Z", "Ctrl+S"],
    answer: "Ctrl+C",
    correctNote: "Ctrl+C copies your selected text so you can use it again.",
    wrongNote: "Copy is Ctrl+C. Ctrl+V pastes, Ctrl+Z undoes and Ctrl+S saves.",
  },
  {
    id: "q2",
    kind: "choice",
    prompt: "Which keyboard shortcut pastes the text you copied?",
    help: "Imagine you've copied a sentence and moved your cursor to a new line.",
    options: ["Ctrl+C", "Ctrl+V", "Ctrl+Z", "Ctrl+S"],
    answer: "Ctrl+V",
    correctNote: "Ctrl+V pastes at your cursor.",
    wrongNote: "Paste is Ctrl+V. It places the copied text where your cursor is.",
  },
  {
    id: "q3",
    kind: "boolean",
    prompt: "Ctrl+Z undoes your last action.",
    options: ["True", "False"],
    answer: "True",
    correctNote: "Undo takes back the last change. It can help when you make a mistake.",
    wrongNote: "This one is true. Ctrl+Z takes back the last change.",
  },
  {
    id: "q4",
    kind: "blank",
    prompt: "Save your document by pressing ____.",
    help: "Your shortcut",
    answer: "Ctrl+S",
    correctNote: "Ctrl+S saves your work. Try saying “S is for Save.”",
    wrongNote: "Not quite — Ctrl+S is the save shortcut. Ctrl+P opens print. Try saying “S is for Save.”",
  },
  {
    id: "q5",
    kind: "match",
    prompt: "Match each shortcut to its action.",
    help: "Choose an action from each labelled list.",
    options: ["Bold", "Italic", "Underline", "Save"],
    answer: ["Bold", "Italic"],
    correctNote: "Ctrl+B makes text bold. Ctrl+I makes it italic.",
    wrongNote: "Ctrl+B is Bold and Ctrl+I is Italic. Try those two matches.",
  },
];

export const matchRows = [
  { id: "bold", label: "Ctrl+B", answer: "Bold" },
  { id: "italic", label: "Ctrl+I", answer: "Italic" },
];

export type Assignment = {
  id: string;
  title: string;
  course: string;
  meta: string;
  brief: string;
  submit: string;
  lookFor: string;
  filename: string;
  format: string;
  accept: string;
  status: "under-review" | "not-started" | "submitted" | "reviewed";
  kind: "office" | "python";
  practical?: string;
};

export const assignments: Assignment[] = [
  {
    id: "holiday-story",
    title: "My holiday story",
    course: "Microsoft Word",
    meta: "Week 4 practice · Word shortcut keys · Day 24 companion task · No due date",
    brief:
      "Write a short holiday story in Word. Give it a title, write 5–8 sentences and use copy, paste or undo to help you edit. Save your finished story as a .docx file.",
    submit: "One .docx file with a title, readable sentences and your name. Suggested filename: amara-holiday-story.docx.",
    lookFor: "A clear title, complete sentences, thoughtful editing and a file that opens correctly.",
    filename: "amara-holiday-story.docx",
    format: ".docx",
    accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    status: "under-review",
    kind: "office",
  },
  {
    id: "sum-worksheet",
    title: "Simple SUM formula worksheet",
    course: "Microsoft Excel",
    meta: "Microsoft Excel · Days 78–147 · Later-course sample · No due date",
    brief: "Add a list of values and use SUM to find the total.",
    submit: "One .xlsx file with a short list of numbers and a SUM formula.",
    lookFor: "A clear list and a formula that adds the list.",
    filename: "sum-practice.xlsx",
    format: ".xlsx",
    accept: ".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    status: "not-started",
    kind: "office",
  },
  {
    id: "transitions",
    title: "Transitions presentation",
    course: "Microsoft PowerPoint",
    meta: "Microsoft PowerPoint · Days 148–210 · Later-course sample · No due date",
    brief: "Create a short presentation and add clear, consistent transitions.",
    submit: "One .pptx file with a title slide and at least three more slides.",
    lookFor: "A readable title and transitions that are easy to follow.",
    filename: "transitions.pptx",
    format: ".pptx",
    accept: ".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation",
    status: "not-started",
    kind: "office",
  },
  {
    id: "number-guessing",
    title: "Number Guessing Game",
    course: "Programming and Python",
    meta: "Programming and Python · Days 211–364 · No due date",
    brief: "Use input, numbers and conditions to check a guess.",
    submit: "Run the practical in the browser. No file upload is needed.",
    lookFor: "A secret number, a whole-number guess and a message for each outcome.",
    filename: "main.py",
    format: ".py",
    accept: ".py",
    status: "not-started",
    kind: "python",
    practical: "number-guessing",
  },
  {
    id: "treasure-hunt",
    title: "Treasure Hunt",
    course: "Programming and Python",
    meta: "Programming and Python · Days 211–364 · No due date",
    brief: "Practise variables, loops and functions on a new adventure.",
    submit: "Run the practical in the browser. No file upload is needed.",
    lookFor: "A step-by-step hunt that uses a loop and a clear message.",
    filename: "treasure.py",
    format: ".py",
    accept: ".py",
    status: "not-started",
    kind: "python",
    practical: "treasure-hunt",
  },
];

export const starterCode = `secret = 7
guess = int(input("Guess 1-10: "))
if guess == secret:
    print("You found it!")
elif guess < secret:
    print("A little higher!")
else:
    print("A little lower!")
`;

export const treasureStarter = `clue = "flower pot"
steps = ["garden", "sandwiches", "flower pot"]
for place in steps:
    print("Look near the " + place)
print("You found the treasure!")
`;

export const leaderboard = [
  { rank: 1, initials: "ZB", name: "Zara Bello", you: false, quiz: "95%", assignments: "2/2", consistency: "5 days", points: 96 },
  { rank: 2, initials: "NM", name: "Noah Mensah", you: false, quiz: "90%", assignments: "2/2", consistency: "5 days", points: 92 },
  { rank: 3, initials: "AY", name: "Aisha Yusuf", you: false, quiz: "90%", assignments: "2/2", consistency: "4 days", points: 90 },
  { rank: 4, initials: "AO", name: "Amara Okafor", you: true, quiz: "85%", assignments: "1/2", consistency: "5 days", points: 86 },
  { rank: 5, initials: "LC", name: "Leo Chen", you: false, quiz: "80%", assignments: "1/2", consistency: "4 days", points: 82 },
  { rank: 6, initials: "SJ", name: "Sofia James", you: false, quiz: "75%", assignments: "1/2", consistency: "4 days", points: 78 },
];

export const quizHistory = [
  { day: 23, title: "Select and move text", score: "80%", note: "Completed · Review available" },
  { day: 22, title: "Finding your way around Word", score: "90%", note: "Completed · Review available" },
  { day: 21, title: "Weekly review", score: "80%", note: "Completed · Review available" },
  { day: 18, title: "Formatting practice", score: "60%", note: "Completed · Review available" },
];

export const progressBars = [
  { label: "Day 18", value: 60 },
  { label: "Day 21", value: 80 },
  { label: "Day 22", value: 90 },
  { label: "Day 23", value: 80 },
];

export type Learner = {
  id: string;
  initials: string;
  name: string;
  lessons: string;
  word: string;
  wordPercent: number;
  quiz: string;
  files: number;
  next: "On track" | "Review file" | "Check in";
  streak: string;
  observation: string;
};

export const learners: Learner[] = [
  {
    id: "zara-bello",
    initials: "ZB",
    name: "Zara Bello",
    lessons: "41/365",
    word: "41/77 · Days 1–77",
    wordPercent: 53,
    quiz: "95%",
    files: 2,
    next: "On track",
    streak: "5-day learning streak",
    observation: "Zara is moving steadily through Word and handing work in on time.",
  },
  {
    id: "noah-mensah",
    initials: "NM",
    name: "Noah Mensah",
    lessons: "32/365",
    word: "32/77 · Days 1–77",
    wordPercent: 42,
    quiz: "90%",
    files: 1,
    next: "On track",
    streak: "4-day learning streak",
    observation: "Noah explains his steps clearly. A short check-in can keep the pace kind.",
  },
  {
    id: "aisha-yusuf",
    initials: "AY",
    name: "Aisha Yusuf",
    lessons: "29/365",
    word: "29/77 · Days 1–77",
    wordPercent: 38,
    quiz: "90%",
    files: 0,
    next: "On track",
    streak: "4-day learning streak",
    observation: "Aisha's quiz results are strong. She has no files waiting.",
  },
  {
    id: "amara-okafor",
    initials: "AO",
    name: "Amara Okafor",
    lessons: "23/365",
    word: "23/77 · Days 1–77",
    wordPercent: 30,
    quiz: "85%",
    files: 1,
    next: "Review file",
    streak: "5-day learning streak",
    observation: "Amara is building a steady learning habit. A short recap of save and print shortcuts could help before the next Word task.",
  },
  {
    id: "leo-chen",
    initials: "LC",
    name: "Leo Chen",
    lessons: "18/365",
    word: "18/77 · Days 1–77",
    wordPercent: 23,
    quiz: "80%",
    files: 0,
    next: "Check in",
    streak: "3-day learning streak",
    observation: "Leo has been quiet this week. A friendly check-in is enough.",
  },
  {
    id: "sofia-james",
    initials: "SJ",
    name: "Sofia James",
    lessons: "15/365",
    word: "15/77 · Days 1–77",
    wordPercent: 19,
    quiz: "75%",
    files: 0,
    next: "Check in",
    streak: "2-day learning streak",
    observation: "Sofia may need a smaller next step in Word before a new task.",
  },
];

export const submissionQueue = [
  { id: "holiday-story", learner: "Amara Okafor", file: "My holiday story · .docx", learnerId: "amara-okafor" },
  { id: "edited-story", learner: "Zara Bello", file: "Edited story · .docx", learnerId: "zara-bello" },
  { id: "showcase", learner: "Zara Bello", file: "Story showcase · .docx", learnerId: "zara-bello" },
  { id: "noah-story", learner: "Noah Mensah", file: "My holiday story · .docx", learnerId: "noah-mensah" },
];

export const holidayPreview = [
  "During the holiday, I visited my cousins. We made a picnic in the garden and shared our favourite stories. I helped pack the sandwiches and a big bottle of water.",
  "After lunch, we played a treasure hunt. I found a clue behind a flower pot. My cousin found the last clue near the gate.",
  "We all worked together to find the treasure. My favourite part was helping everyone solve the clues!",
];

export const reviewCriteria = [
  { id: "title", label: "Clear title and learner name", state: "Met" },
  { id: "sentences", label: "5–8 readable, complete sentences", state: "Met" },
  { id: "opens", label: "Word file opens correctly", state: "Met" },
  { id: "shortcut", label: "Explain one shortcut used while editing", state: "Follow up" },
];

export const findAssignment = (id: string) => assignments.find((item) => item.id === id);
export const findLearner = (id: string) => learners.find((item) => item.id === id);

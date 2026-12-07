
"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowDownToLine,
  CalendarDays,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock3,
  CloudUpload,
  ExternalLink,
  FileArchive,
  FileImage,
  FileText,
  Info,
  Link2,
  MessageCircle,
  Paperclip,
  Sparkles,
  Upload,
  X,
} from "lucide-react";

type WorkspaceTab = "Project brief" | "Resources" | "Feedback";

type Resource = {
  name: string;
  description: string;
  type: string;
  size: string;
  icon: "pdf" | "image" | "zip";
};

const resources: Resource[] = [
  {
    name: "Project brief.pdf",
    description: "The complete project instructions",
    type: "PDF",
    size: "1.8 MB",
    icon: "pdf",
  },
  {
    name: "Visual inspiration.png",
    description: "Visual references for your project",
    type: "PNG",
    size: "2.4 MB",
    icon: "image",
  },
  {
    name: "Starter files.zip",
    description: "Files to help you get started",
    type: "ZIP",
    size: "4.2 MB",
    icon: "zip",
  },
  {
    name: "Design checklist.pdf",
    description: "A checklist for reviewing your work",
    type: "PDF",
    size: "860 KB",
    icon: "pdf",
  },
];

const rubric = [
  { title: "Visual hierarchy", description: "Clear structure and content organisation", score: 30 },
  { title: "Colour and typography", description: "Consistent and thoughtful visual choices", score: 25 },
  { title: "User experience", description: "Ease of use and intuitive navigation", score: 25 },
  { title: "Presentation", description: "Quality and clarity of your final submission", score: 20 },
];

function ResourceIcon({ type }: { type: Resource["icon"] }) {
  if (type === "image") return <FileImage size={20} />;
  if (type === "zip") return <FileArchive size={20} />;
  return <FileText size={20} />;
}

export function EarlAssignmentWorkspace({
  assignmentId,
}: {
  assignmentId: string;
}) {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("Project brief");
  const [projectUrl, setProjectUrl] = useState("");
  const [mentorNote, setMentorNote] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [originalWork, setOriginalWork] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    if (!selected) return;

    const allowedExtensions = [".pdf", ".png", ".jpg", ".jpeg", ".zip"];
    const valid = allowedExtensions.some((extension) =>
      selected.name.toLowerCase().endsWith(extension)
    );

    if (!valid) {
      setError("Please upload a PDF, PNG, JPG, or ZIP file.");
      setFile(null);
      return;
    }

    setError("");
    setFile(selected);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!projectUrl.trim() && !file) {
      setError("Add a project link or upload a file before submitting.");
      return;
    }

    if (!originalWork) {
      setError("Please confirm that this is your original work.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  const tabs: WorkspaceTab[] = ["Project brief", "Resources", "Feedback"];

  return (
    <main className="mx-auto w-full max-w-[1400px] pb-10">
      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#858797] sm:text-sm">
        <Link href="/earl" className="hover:text-[#4543a8]">
          My learning
        </Link>
        <span>/</span>
        <Link href="/earl/assignments" className="hover:text-[#4543a8]">
          Assignments
        </Link>
        <span>/</span>
        <span className="font-medium text-[#4543a8]">Project 03</span>
      </div>

      {/* Back */}
      <Link
        href="/student/assignments"
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#77798b] transition hover:text-[#4543a8]"
      >
        <ArrowLeft size={16} />
        All assignments
      </Link>

      {/* Main layout */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
        {/* LEFT COLUMN */}
        <section className="min-w-0 space-y-5">
          {/* Project introduction */}
          <div className="rounded-2xl border border-[#e9eaf0] bg-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#eeedff] px-3 py-1.5 text-xs font-semibold text-[#514da5]">
                Project 03
              </span>
              <span className="text-xs text-[#9293a1]">
                Visual Design Essentials
              </span>
              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#fff4df] px-3 py-1.5 text-xs font-semibold text-[#a66b16]">
                <Clock3 size={13} />
                In progress
              </span>
            </div>

            <h1 className="mt-5 text-2xl font-bold tracking-tight text-[#25263d] sm:text-3xl">
              Learning app · Visual direction
            </h1>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#77798b]">
              Create a visual direction for a learning application that makes
              learning feel simple, engaging, and accessible. Use what you have
              learned about colour, typography, layout, and visual hierarchy to
              bring your ideas to life.
            </p>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#f0f0f4] pt-5 text-sm text-[#77798b]">
              <span className="inline-flex items-center gap-2">
                <CalendarDaysIcon />
                Due 26 November 2026
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock3 size={16} />
                Estimated time: 3–4 hours
              </span>
            </div>
          </div>

          {/* Tabs */}
          <div className="rounded-2xl border border-[#e9eaf0] bg-white">
            <div className="flex gap-6 overflow-x-auto border-b border-[#ededf2] px-5 sm:px-7">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative flex shrink-0 items-center gap-2 py-4 text-sm font-semibold transition ${
                    activeTab === tab
                      ? "text-[#4543a8]"
                      : "text-[#858797] hover:text-[#4543a8]"
                  }`}
                >
                  {tab}
                  {tab === "Resources" && (
                    <span className="rounded-full bg-[#f1f0ff] px-2 py-0.5 text-[10px] text-[#514da5]">
                      4
                    </span>
                  )}
                  {activeTab === tab && (
                    <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#4543a8]" />
                  )}
                </button>
              ))}
            </div>

            <div className="p-5 sm:p-7">
              {activeTab === "Project brief" && (
                <div className="space-y-8">
                  <section>
                    <div className="mb-3 flex items-center gap-2">
                      <BookOpen size={18} className="text-[#514da5]" />
                      <h2 className="font-bold text-[#292a40]">
                        The challenge
                      </h2>
                    </div>
                    <p className="text-sm leading-7 text-[#77798b]">
                      Imagine you have been asked to design the visual
                      direction for a new learning app. The app should help
                      students discover lessons, track their progress, and
                      stay motivated throughout their learning journey.
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[#77798b]">
                      Your task is to develop a clear visual direction that
                      communicates the purpose of the product and creates a
                      positive learning experience.
                    </p>
                  </section>

                  <section>
                    <h2 className="font-bold text-[#292a40]">
                      What you need to do
                    </h2>
                    <div className="mt-4 space-y-4">
                      {[
                        {
                          number: "01",
                          title: "Explore your direction",
                          description:
                            "Think about the audience, the purpose of the app, and the feeling your design should communicate.",
                        },
                        {
                          number: "02",
                          title: "Build your visual system",
                          description:
                            "Choose a colour palette, typography, spacing, and visual elements that work together.",
                        },
                        {
                          number: "03",
                          title: "Present your concept",
                          description:
                            "Bring your ideas together in a clear presentation that explains your design decisions.",
                        },
                      ].map((step) => (
                        <div key={step.number} className="flex gap-4">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f1f0ff] text-xs font-bold text-[#514da5]">
                            {step.number}
                          </div>
                          <div>
                            <h3 className="text-sm font-semibold text-[#45465c]">
                              {step.title}
                            </h3>
                            <p className="mt-1 text-sm leading-6 text-[#858797]">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h2 className="font-bold text-[#292a40]">
                      Expected deliverables
                    </h2>
                    <p className="mt-1 text-sm text-[#858797]">
                      Make sure your final submission includes these three
                      things.
                    </p>

                    <div className="mt-4 grid gap-3 sm:grid-cols-3">
                      {[
                        "A visual moodboard",
                        "Your colour and typography system",
                        "A presentation of your final direction",
                      ].map((item, index) => (
                        <div
                          key={item}
                          className="rounded-xl border border-[#e9eaf0] bg-[#fafafd] p-4"
                        >
                          <span className="text-xs font-bold text-[#514da5]">
                            0{index + 1}
                          </span>
                          <p className="mt-2 text-sm font-semibold leading-6 text-[#45465c]">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h2 className="font-bold text-[#292a40]">
                      Project files
                    </h2>
                    <p className="mt-1 text-sm text-[#858797]">
                      Use these materials as you work through the challenge.
                    </p>

                    <div className="mt-4 space-y-3">
                      {resources.slice(0, 2).map((resource) => (
                        <ResourceRow key={resource.name} resource={resource} />
                      ))}
                    </div>
                  </section>

                  <section>
                    <h2 className="font-bold text-[#292a40]">
                      Assessment rubric
                    </h2>
                    <p className="mt-1 text-sm text-[#858797]">
                      Your tutor will assess your work using these criteria.
                    </p>

                    <div className="mt-4 overflow-hidden rounded-xl border border-[#e9eaf0]">
                      {rubric.map((item, index) => (
                        <div
                          key={item.title}
                          className={`flex items-center justify-between gap-4 p-4 ${
                            index !== rubric.length - 1
                              ? "border-b border-[#ededf2]"
                              : ""
                          }`}
                        >
                          <div>
                            <p className="text-sm font-semibold text-[#45465c]">
                              {item.title}
                            </p>
                            <p className="mt-1 text-xs leading-5 text-[#858797]">
                              {item.description}
                            </p>
                          </div>
                          <span className="shrink-0 text-sm font-bold text-[#514da5]">
                            {item.score}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="rounded-xl bg-[#f6f1e7] p-4 sm:p-5">
                    <div className="flex gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#b47a26]">
                        <Sparkles size={18} />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-[#4c4438]">
                          A tip from your mentor
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-[#82796c]">
                          Don&apos;t rush into choosing colours or fonts.
                          First, think about the people who will use your app
                          and the experience you want them to have. Great
                          design starts with understanding the problem.
                        </p>
                      </div>
                    </div>
                  </section>
                </div>
              )}

              {activeTab === "Resources" && (
                <section>
                  <h2 className="text-lg font-bold text-[#292a40]">
                    Project resources
                  </h2>
                  <p className="mt-1 text-sm text-[#858797]">
                    Materials provided to help you complete this assignment.
                  </p>
                  <div className="mt-5 space-y-3">
                    {resources.map((resource) => (
                      <ResourceRow key={resource.name} resource={resource} />
                    ))}
                  </div>
                </section>
              )}

              {activeTab === "Feedback" && (
                <section>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f1f0ff] text-[#514da5]">
                    <MessageCircle size={22} />
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-[#292a40]">
                    Feedback from your mentor
                  </h2>
                  <p className="mt-2 max-w-lg text-sm leading-7 text-[#858797]">
                    Your mentor&apos;s feedback will appear here after you
                    submit your assignment and it has been reviewed.
                  </p>
                  <div className="mt-5 rounded-xl border border-dashed border-[#dedee9] bg-[#fafafd] p-5 text-center">
                    <Clock3 size={22} className="mx-auto text-[#999baa]" />
                    <p className="mt-2 text-sm font-semibold text-[#45465c]">
                      Feedback not available yet
                    </p>
                    <p className="mt-1 text-xs text-[#858797]">
                      Submit your work to receive feedback from your mentor.
                    </p>
                  </div>
                </section>
              )}
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: SUBMISSION */}
        <aside className="space-y-5">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#e9eaf0] bg-white p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-[#292a40]">
                Your submission
              </h2>
              <span className="rounded-full bg-[#fff4df] px-3 py-1 text-xs font-semibold text-[#a66b16]">
                In progress
              </span>
            </div>

            <div className="mt-5 rounded-xl bg-[#faf5eb] p-4">
              <div className="flex items-center gap-2 text-[#a66b16]">
                <CalendarDaysIcon />
                <span className="text-xs font-semibold">Submission deadline</span>
              </div>
              <p className="mt-2 text-lg font-bold text-[#4c4438]">
                26 November 2026
              </p>
              <p className="mt-1 text-xs text-[#82796c]">
                Make sure you submit before the deadline.
              </p>
            </div>

            {submitted ? (
              <div className="mt-5 rounded-xl border border-[#d5ebdc] bg-[#eff9f2] p-5">
                <CheckCircle2 size={25} className="text-[#287747]" />
                <h3 className="mt-3 font-bold text-[#287747]">
                  Submission received
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#567663]">
                  Your sample submission has been marked as submitted in this
                  preview. No data has been sent to a server.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-sm font-semibold text-[#287747] underline"
                >
                  Edit submission
                </button>
              </div>
            ) : (
              <>
                <div className="mt-6">
                  <label
                    htmlFor="project-url"
                    className="text-sm font-semibold text-[#45465c]"
                  >
                    Project URL
                  </label>
                  <p className="mt-1 text-xs leading-5 text-[#858797]">
                    Share a link to your Figma project or online presentation.
                  </p>
                  <div className="relative mt-3">
                    <Link2
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999baa]"
                    />
                    <input
                      id="project-url"
                      type="url"
                      value={projectUrl}
                      onChange={(event) => setProjectUrl(event.target.value)}
                      placeholder="https://figma.com/..."
                      className="h-11 w-full rounded-xl border border-[#e5e6ed] bg-white pl-9 pr-3 text-sm outline-none transition focus:border-[#7774c5] focus:ring-2 focus:ring-[#4543a8]/10"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label className="text-sm font-semibold text-[#45465c]">
                    Attach your files
                  </label>
                  <p className="mt-1 text-xs leading-5 text-[#858797]">
                    Upload your final work. PDF, PNG, JPG or ZIP.
                  </p>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg,.zip"
                    onChange={handleFile}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-3 flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#c9c8e4] bg-[#fafafd] px-4 py-7 text-center transition hover:border-[#7774c5] hover:bg-[#f6f5ff]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eeedff] text-[#514da5]">
                      <CloudUpload size={22} />
                    </div>
                    <span className="mt-3 text-sm font-semibold text-[#4543a8]">
                      Click to upload a file
                    </span>
                    <span className="mt-1 text-xs text-[#999baa]">
                      or choose a file from your device
                    </span>
                    <span className="mt-2 text-[11px] text-[#a1a2af]">
                      Maximum file size: 20 MB
                    </span>
                  </button>

                  {file && (
                    <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#e9eaf0] p-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f1f0ff] text-[#514da5]">
                        <Paperclip size={17} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-[#45465c]">
                          {file.name}
                        </p>
                        <p className="mt-1 text-[11px] text-[#9293a1]">
                          {(file.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setFile(null);
                          if (fileInputRef.current) {
                            fileInputRef.current.value = "";
                          }
                        }}
                        className="text-[#9293a1] hover:text-red-500"
                        aria-label="Remove uploaded file"
                      >
                        <X size={17} />
                      </button>
                    </div>
                  )}
                </div>

                <div className="mt-6">
                  <label
                    htmlFor="mentor-note"
                    className="text-sm font-semibold text-[#45465c]"
                  >
                    Note for your mentor
                  </label>
                  <p className="mt-1 text-xs leading-5 text-[#858797]">
                    Share anything you would like your mentor to know.
                  </p>
                  <textarea
                    id="mentor-note"
                    rows={4}
                    value={mentorNote}
                    onChange={(event) => setMentorNote(event.target.value)}
                    placeholder="Add a note about your work..."
                    className="mt-3 w-full resize-none rounded-xl border border-[#e5e6ed] p-3 text-sm outline-none transition placeholder:text-[#a1a2af] focus:border-[#7774c5] focus:ring-2 focus:ring-[#4543a8]/10"
                  />
                </div>

                <label className="mt-5 flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={originalWork}
                    onChange={(event) =>
                      setOriginalWork(event.target.checked)
                    }
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#4543a8]"
                  />
                  <span className="text-xs leading-5 text-[#77798b]">
                    I confirm that this submission is my original work and
                    that I have acknowledged any resources I used.
                  </span>
                </label>

                {error && (
                  <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-xs leading-5 text-red-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#4543a8] px-4 text-sm font-semibold text-white transition hover:bg-[#37358d]"
                >
                  Submit for feedback
                  <ArrowRight size={16} />
                </button>

                <p className="mt-3 text-center text-[11px] text-[#999baa]">
                  Your work is not submitted until you click this button.
                </p>
              </>
            )}
          </form>

          {/* Review expectations */}
          <div className="rounded-2xl border border-[#e9eaf0] bg-white p-5">
            <div className="flex items-center gap-2">
              <Info size={18} className="text-[#514da5]" />
              <h3 className="text-sm font-bold text-[#45465c]">
                What happens next?
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eeedff] text-[#514da5]">
                  <Upload size={15} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#45465c]">
                    Submit your work
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#858797]">
                    Share your project link or upload your completed files.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eeedff] text-[#514da5]">
                  <Clock3 size={15} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#45465c]">
                    Mentor review
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#858797]">
                    Your tutor will review your submission and assess your work.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e8f6ed] text-[#287747]">
                  <Check size={15} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#45465c]">
                    Receive feedback
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#858797]">
                    View your tutor&apos;s comments and assessment once
                    available.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="px-2 text-center text-xs text-[#999baa]">
            Assignment reference: {assignmentId}
          </p>
        </aside>
      </div>
    </main>
  );
}

function ResourceRow({ resource }: { resource: Resource }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-[#e9eaf0] p-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f1f0ff] text-[#514da5]">
        <ResourceIcon type={resource.icon} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-[#45465c]">
          {resource.name}
        </p>
        <p className="mt-1 text-xs text-[#9293a1]">
          {resource.description} · {resource.size}
        </p>
      </div>
      <span className="shrink-0 rounded-md bg-[#f4f4f7] px-2 py-1 text-[10px] font-semibold text-[#77798b]">
        {resource.type}
      </span>
    </div>
  );
}

function CalendarDaysIcon() {
  return <CalendarDays size={16} />;
}

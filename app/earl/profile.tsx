
"use client";

import { useState } from "react";
import {
  UserRound,
  Settings2,
  Camera,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  GraduationCap,
  BookOpen,
  Bell,
  ShieldCheck,
  Monitor,
  Sun,
  Moon,
  Globe,
  Clock3,
  Target,
  LockKeyhole,
  Check,
  ChevronRight,
  Save,
  User,
  Languages,
  Laptop,
} from "lucide-react";

import { PageBody, PageWrapper } from "@/components/portal/PageFrame";

type MainTab = "profile" | "settings";
type ProfileTab = "personal" | "additional";
type Appearance = "light" | "dark" | "system";

type NotificationToggleProps = {
  title: string;
  description: string;
  checked: boolean;
  onChange: () => void;
};

function NotificationToggle({
  title,
  description,
  checked,
  onChange,
}: NotificationToggleProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-[#22243c]">{title}</p>
        <p className="mt-1 text-xs leading-5 text-[#85899a]">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? "bg-[#4543a8]" : "bg-[#d9dbe3]"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

function SectionHeading({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof UserRound;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6 flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f0efff] text-[#4543a8]">
        <Icon size={19} />
      </div>

      <div>
        <h3 className="text-base font-bold text-[#22243c]">{title}</h3>
        <p className="mt-1 text-xs leading-5 text-[#85899a]">
          {description}
        </p>
      </div>
    </div>
  );
}

function FormField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  icon: Icon,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  icon?: typeof UserRound;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold text-[#55596c]">
        {label}
      </span>

      <div className="relative flex h-12 items-center">
        {Icon && (
          <span className="pointer-events-none absolute left-4 top-1/2 flex -translate-y-1/2 items-center justify-center">
            <Icon size={16} className="text-[#a0a3b1]" />
          </span>
        )}

        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={`h-full w-full rounded-xl border border-[#e8e8ef] bg-white text-sm text-[#292b40] outline-none transition placeholder:text-[#b1b3bf] focus:border-[#7775c5] focus:ring-4 focus:ring-[#4543a8]/5 ${
            Icon ? "pl-11 pr-4" : "px-4"
          }`}
        />
      </div>
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold text-[#55596c]">
        {label}
      </span>

      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full rounded-xl border border-[#e8e8ef] bg-white px-4 text-sm text-[#292b40] outline-none transition focus:border-[#7775c5] focus:ring-4 focus:ring-[#4543a8]/5"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export const EarlProfile = () => {
  const [activeTab, setActiveTab] = useState<MainTab>("profile");
  const [profileTab, setProfileTab] = useState<ProfileTab>("personal");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [gender, setGender] = useState("Prefer not to say");
  const [occupation, setOccupation] = useState("");
  const [bio, setBio] = useState("");
  const [profileImage, setProfileImage] = useState("");

  const [language, setLanguage] = useState("English");
  const [timezone, setTimezone] = useState("Africa/Lagos (GMT +1)");
  const [learningGoal, setLearningGoal] = useState("5 hours per week");
  const [learningStyle, setLearningStyle] = useState("Visual learning");

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [lessonNotifications, setLessonNotifications] = useState(true);
  const [assignmentNotifications, setAssignmentNotifications] =
    useState(true);
  const [announcementNotifications, setAnnouncementNotifications] =
    useState(false);
  const [securityNotifications, setSecurityNotifications] = useState(true);

  const [appearance, setAppearance] = useState<Appearance>("light");
  const [twoFactor, setTwoFactor] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleLocalSave = () => {
    setFeedback(
      "Your changes are currently held in this page only. Profile and settings APIs are not connected yet."
    );
  };

  const handlePhotoChange = (file?: File) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setFeedback("Please select a valid image file.");
      return;
    }

    setProfileImage(URL.createObjectURL(file));
    setFeedback("Profile photo preview updated. It has not been uploaded.");
  };

  return (
    <PageWrapper>
      <PageBody>
        <div className="mx-auto w-full max-w-[1440px] space-y-6 pb-10">
          {/* Page heading */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[#85899a]">
                <span>Student Portal</span>
                <ChevronRight size={13} />
                <span className="text-[#4543a8]">
                  {activeTab === "profile" ? "Profile" : "Settings"}
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-[#22243c] sm:text-3xl">
                Profile and Settings
              </h1>

              <p className="mt-2 text-sm text-[#85899a]">
                Manage your personal information and learning preferences.
              </p>
            </div>

            <div className="flex w-fit items-center gap-2 rounded-full border border-[#e9e8f5] bg-white px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#45ad78]" />
              <span className="text-xs font-semibold text-[#55596c]">
                Earl Student Account
              </span>
            </div>
          </div>

          {/* Main tabs */}
          <div className="flex gap-2 border-b border-[#e9e9f0]">
            <button
              type="button"
              onClick={() => {
                setActiveTab("profile");
                setFeedback("");
              }}
              className={`flex items-center gap-2 border-b-2 px-5 py-4 text-sm font-semibold transition ${
                activeTab === "profile"
                  ? "border-[#4543a8] text-[#4543a8]"
                  : "border-transparent text-[#85899a] hover:text-[#4543a8]"
              }`}
            >
              <UserRound size={17} />
              My Profile
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("settings");
                setFeedback("");
              }}
              className={`flex items-center gap-2 border-b-2 px-5 py-4 text-sm font-semibold transition ${
                activeTab === "settings"
                  ? "border-[#4543a8] text-[#4543a8]"
                  : "border-transparent text-[#85899a] hover:text-[#4543a8]"
              }`}
            >
              <Settings2 size={17} />
              Settings
            </button>
          </div>

          {/* Profile view */}
          {activeTab === "profile" && (
            <div className="space-y-6">
              {/* Profile banner */}
              <div className="relative overflow-hidden rounded-2xl bg-[#4543a8] px-6 py-8 text-white sm:px-9 sm:py-10">
                <div className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full border-[35px] border-white/5" />
                <div className="pointer-events-none absolute -bottom-28 right-48 h-64 w-64 rounded-full border-[30px] border-white/5" />

                <div className="relative z-10 max-w-xl">
                  <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/90">
                    Your learning journey
                  </span>

                  <h2 className="mt-5 text-2xl font-bold leading-tight sm:text-3xl">
                    Keep growing.
                    <br />
                    Keep becoming better.
                  </h2>

                  <p className="mt-3 max-w-md text-sm leading-6 text-white/75">
                    Your profile tells your learning story. Keep your
                    information up to date as you progress.
                  </p>
                </div>
              </div>

              {/* Student identity card */}
              <div className="rounded-2xl border border-[#ececf2] bg-white p-5 shadow-[0_3px_15px_rgba(20,20,60,0.025)] sm:p-7">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="relative h-[76px] w-[76px] shrink-0">
                      {profileImage ? (
                        <img
                          src={profileImage}
                          alt="Profile preview"
                          className="h-full w-full rounded-2xl object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#f0efff] text-[#4543a8]">
                          <UserRound size={34} />
                        </div>
                      )}

                      <label
                        htmlFor="profile-photo"
                        className="absolute -bottom-2 -right-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#4543a8] text-white shadow-md transition hover:bg-[#35338d]"
                        title="Change profile photo"
                      >
                        <Camera size={14} />
                      </label>

                      <input
                        id="profile-photo"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(event) =>
                          handlePhotoChange(event.target.files?.[0])
                        }
                      />
                    </div>

                    <div className="min-w-0">
                      <h2 className="truncate text-lg font-bold text-[#22243c] sm:text-xl">
                        {fullName || "Your Name"}
                      </h2>

                      <p className="mt-1 truncate text-sm text-[#85899a]">
                        {email || "your.email@example.com"}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#f0efff] px-3 py-1 text-[10px] font-bold text-[#4543a8]">
                          EARL STUDENT
                        </span>

                        <span className="flex items-center gap-1 text-[10px] font-semibold text-[#31976a]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#45ad78]" />
                          Account active
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setProfileTab("personal");
                      setFeedback("");
                      document
                        .getElementById("profile-information")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="flex h-11 items-center justify-center gap-2 rounded-xl border border-[#e5e4f2] px-5 text-xs font-semibold text-[#4543a8] transition hover:bg-[#f7f6ff]"
                  >
                    <UserRound size={15} />
                    Edit profile
                  </button>
                </div>
              </div>

              {/* Profile information */}
              <div
                id="profile-information"
                className="rounded-2xl border border-[#ececf2] bg-white p-5 shadow-[0_3px_15px_rgba(20,20,60,0.025)] sm:p-7"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-base font-bold text-[#22243c]">
                      Profile information
                    </h3>
                    <p className="mt-1 text-xs text-[#85899a]">
                      Update your personal details and profile information.
                    </p>
                  </div>

                  <div className="flex w-fit rounded-xl bg-[#f5f5f9] p-1">
                    <button
                      type="button"
                      onClick={() => setProfileTab("personal")}
                      className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                        profileTab === "personal"
                          ? "bg-white text-[#4543a8] shadow-sm"
                          : "text-[#85899a] hover:text-[#4543a8]"
                      }`}
                    >
                      Personal information
                    </button>

                    <button
                      type="button"
                      onClick={() => setProfileTab("additional")}
                      className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                        profileTab === "additional"
                          ? "bg-white text-[#4543a8] shadow-sm"
                          : "text-[#85899a] hover:text-[#4543a8]"
                      }`}
                    >
                      Additional details
                    </button>
                  </div>
                </div>

                {profileTab === "personal" ? (
                  <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FormField
                      label="Full name"
                      value={fullName}
                      onChange={setFullName}
                      placeholder="Enter your full name"
                      icon={User}
                    />

                    <FormField
                      label="Email address"
                      value={email}
                      onChange={setEmail}
                      placeholder="Enter your email address"
                      type="email"
                      icon={Mail}
                    />

                    <FormField
                      label="Phone number"
                      value={phone}
                      onChange={setPhone}
                      placeholder="Enter your phone number"
                      type="tel"
                      icon={Phone}
                    />

                    <FormField
                      label="Location"
                      value={location}
                      onChange={setLocation}
                      placeholder="City, Country"
                      icon={MapPin}
                    />

                    <FormField
                      label="Date of birth"
                      value={dateOfBirth}
                      onChange={setDateOfBirth}
                      type="date"
                      icon={CalendarDays}
                    />

                    <SelectField
                      label="Gender"
                      value={gender}
                      onChange={setGender}
                      options={[
                        "Prefer not to say",
                        "Male",
                        "Female",
                      ]}
                    />
                  </div>
                ) : (
                  <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FormField
                      label="Occupation"
                      value={occupation}
                      onChange={setOccupation}
                      placeholder="What do you do?"
                      icon={GraduationCap}
                    />

                    <div>
                      <span className="mb-2 block text-xs font-semibold text-[#55596c]">
                        Programme
                      </span>
                      <div className="flex h-12 items-center gap-3 rounded-xl border border-[#e8e8ef] bg-[#fafafd] px-4">
                        <BookOpen size={16} className="text-[#4543a8]" />
                        <span className="text-sm text-[#85899a]">
                          Your enrolled programme
                        </span>
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block">
                        <span className="mb-2 block text-xs font-semibold text-[#55596c]">
                          About me
                        </span>
                        <textarea
                          value={bio}
                          onChange={(event) => setBio(event.target.value)}
                          rows={4}
                          placeholder="Tell us a little about yourself and your learning interests..."
                          className="w-full resize-none rounded-xl border border-[#e8e8ef] bg-white px-4 py-3 text-sm text-[#292b40] outline-none transition placeholder:text-[#b1b3bf] focus:border-[#7775c5] focus:ring-4 focus:ring-[#4543a8]/5"
                        />
                      </label>
                    </div>
                  </div>
                )}

                <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-[#f0f0f4] pt-5 sm:flex-row sm:items-center">
                  <p className="text-[11px] leading-5 text-[#999cab]">
                    Profile changes are currently for preview only.
                  </p>

                  <button
                    type="button"
                    onClick={handleLocalSave}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#4543a8] px-6 text-xs font-semibold text-white transition hover:bg-[#36348d] sm:w-auto"
                  >
                    <Save size={15} />
                    Save changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Settings view */}
          {activeTab === "settings" && (
            <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
              <div className="space-y-6">
                {/* Learning preferences */}
                <section className="rounded-2xl border border-[#ececf2] bg-white p-5 shadow-[0_3px_15px_rgba(20,20,60,0.025)] sm:p-7">
                  <SectionHeading
                    icon={BookOpen}
                    title="Learning preferences"
                    description="Personalise your learning environment and study experience."
                  />

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <Languages size={15} className="text-[#4543a8]" />
                        <span className="text-xs font-semibold text-[#55596c]">
                          Language
                        </span>
                      </div>

                      <SelectField
                        label=""
                        value={language}
                        onChange={setLanguage}
                        options={[
                          "English",
                          "French",
                          "Spanish",
                        ]}
                      />
                    </div>

                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <Clock3 size={15} className="text-[#4543a8]" />
                        <span className="text-xs font-semibold text-[#55596c]">
                          Time zone
                        </span>
                      </div>

                      <SelectField
                        label=""
                        value={timezone}
                        onChange={setTimezone}
                        options={[
                          "Africa/Lagos (GMT +1)",
                          "Africa/Accra (GMT +0)",
                          "Europe/London (GMT +0)",
                          "America/New_York (GMT -5)",
                        ]}
                      />
                    </div>

                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <Target size={15} className="text-[#4543a8]" />
                        <span className="text-xs font-semibold text-[#55596c]">
                          Weekly learning goal
                        </span>
                      </div>

                      <SelectField
                        label=""
                        value={learningGoal}
                        onChange={setLearningGoal}
                        options={[
                          "2 hours per week",
                          "5 hours per week",
                          "10 hours per week",
                          "15 hours per week",
                          "20 hours per week",
                        ]}
                      />
                    </div>

                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <GraduationCap
                          size={15}
                          className="text-[#4543a8]"
                        />
                        <span className="text-xs font-semibold text-[#55596c]">
                          Preferred learning style
                        </span>
                      </div>

                      <SelectField
                        label=""
                        value={learningStyle}
                        onChange={setLearningStyle}
                        options={[
                          "Visual learning",
                          "Reading and writing",
                          "Practical learning",
                          "Audio learning",
                          "A mix of learning styles",
                        ]}
                      />
                    </div>
                  </div>
                </section>

                {/* Notifications */}
                <section className="rounded-2xl border border-[#ececf2] bg-white p-5 shadow-[0_3px_15px_rgba(20,20,60,0.025)] sm:p-7">
                  <SectionHeading
                    icon={Bell}
                    title="Notification preferences"
                    description="Choose which updates and reminders you want to receive."
                  />

                  <div className="divide-y divide-[#f0f0f4]">
                    <NotificationToggle
                      title="Email notifications"
                      description="Receive important account updates through email."
                      checked={emailNotifications}
                      onChange={() =>
                        setEmailNotifications((value) => !value)
                      }
                    />

                    <NotificationToggle
                      title="Lesson reminders"
                      description="Get reminders about new lessons and your learning schedule."
                      checked={lessonNotifications}
                      onChange={() =>
                        setLessonNotifications((value) => !value)
                      }
                    />

                    <NotificationToggle
                      title="Assignment updates"
                      description="Stay informed about assignments, deadlines and feedback."
                      checked={assignmentNotifications}
                      onChange={() =>
                        setAssignmentNotifications((value) => !value)
                      }
                    />

                    <NotificationToggle
                      title="Announcements"
                      description="Receive updates and announcements from your learning programme."
                      checked={announcementNotifications}
                      onChange={() =>
                        setAnnouncementNotifications((value) => !value)
                      }
                    />

                    <NotificationToggle
                      title="Security notifications"
                      description="Get notified about important account and security activity."
                      checked={securityNotifications}
                      onChange={() =>
                        setSecurityNotifications((value) => !value)
                      }
                    />
                  </div>
                </section>

                {/* Appearance */}
                <section className="rounded-2xl border border-[#ececf2] bg-white p-5 shadow-[0_3px_15px_rgba(20,20,60,0.025)] sm:p-7">
                  <SectionHeading
                    icon={Monitor}
                    title="Appearance"
                    description="Choose how the student portal should look on your device."
                  />

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {(
                      [
                        {
                          value: "light",
                          label: "Light mode",
                          description: "Bright and clear",
                          icon: Sun,
                        },
                        {
                          value: "dark",
                          label: "Dark mode",
                          description: "Easy on the eyes",
                          icon: Moon,
                        },
                        {
                          value: "system",
                          label: "System default",
                          description: "Follow device settings",
                          icon: Laptop,
                        },
                      ] as const
                    ).map((option) => {
                      const Icon = option.icon;
                      const selected = appearance === option.value;

                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setAppearance(option.value)}
                          className={`relative flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                            selected
                              ? "border-[#7775c5] bg-[#f7f6ff]"
                              : "border-[#e8e8ef] bg-white hover:border-[#c9c8e5]"
                          }`}
                        >
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                              selected
                                ? "bg-[#4543a8] text-white"
                                : "bg-[#f3f3f7] text-[#777b8d]"
                            }`}
                          >
                            <Icon size={18} />
                          </div>

                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#292b40]">
                              {option.label}
                            </p>
                            <p className="mt-1 text-[10px] text-[#9295a4]">
                              {option.description}
                            </p>
                          </div>

                          {selected && (
                            <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#4543a8] text-white">
                              <Check size={12} />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-4 text-[11px] leading-5 text-[#999cab]">
                    Appearance selection is a preview preference for now. It
                    does not change the portal theme globally yet.
                  </p>
                </section>

                {/* Security */}
                <section className="rounded-2xl border border-[#ececf2] bg-white p-5 shadow-[0_3px_15px_rgba(20,20,60,0.025)] sm:p-7">
                  <SectionHeading
                    icon={ShieldCheck}
                    title="Security and account"
                    description="Manage your account security preferences."
                  />

                  <div className="flex items-center justify-between gap-4 border-b border-[#f0f0f4] py-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f3f3f8] text-[#777b8d]">
                        <LockKeyhole size={17} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#22243c]">
                          Password
                        </p>
                        <p className="mt-1 text-xs text-[#85899a]">
                          Password management will be connected later.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setFeedback(
                          "Password management is not connected yet."
                        )
                      }
                      className="shrink-0 text-xs font-semibold text-[#4543a8] hover:underline"
                    >
                      Manage
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f3f3f8] text-[#777b8d]">
                        <ShieldCheck size={17} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#22243c]">
                          Two-factor authentication
                        </p>
                        <p className="mt-1 text-xs text-[#85899a]">
                          Add another layer of protection to your account.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={twoFactor}
                      onClick={() => setTwoFactor((value) => !value)}
                      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                        twoFactor ? "bg-[#4543a8]" : "bg-[#d9dbe3]"
                      }`}
                    >
                      <span
                        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
                          twoFactor ? "left-6" : "left-1"
                        }`}
                      />
                    </button>
                  </div>
                </section>

                {/* Settings save */}
                <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#ececf2] bg-white p-5 sm:flex-row sm:items-center sm:px-7">
                  <div>
                    <p className="text-sm font-semibold text-[#22243c]">
                      Save your preferences
                    </p>
                    <p className="mt-1 text-xs text-[#85899a]">
                      Settings are currently local UI previews.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleLocalSave}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#4543a8] px-6 text-xs font-semibold text-white transition hover:bg-[#36348d] sm:w-auto"
                  >
                    <Save size={15} />
                    Save preferences
                  </button>
                </div>
              </div>

              {/* Settings side panel */}
              <aside className="space-y-5">
                <div className="rounded-2xl border border-[#ececf2] bg-white p-6 shadow-[0_3px_15px_rgba(20,20,60,0.025)]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f0efff] text-[#4543a8]">
                    <ShieldCheck size={21} />
                  </div>

                  <h3 className="mt-4 text-base font-bold text-[#22243c]">
                    Your account matters
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-[#85899a]">
                    Keep your personal information accurate and review your
                    notification preferences regularly.
                  </p>

                  <div className="mt-5 rounded-xl bg-[#f7f6ff] p-4">
                    <div className="flex items-center gap-2 text-[#4543a8]">
                      <Check size={15} />
                      <span className="text-xs font-bold">
                        Account status
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-[#777b8d]">
                      Your student account is currently active.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#ececf2] bg-white p-6 shadow-[0_3px_15px_rgba(20,20,60,0.025)]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff7e9] text-[#c18a31]">
                    <Globe size={20} />
                  </div>

                  <h3 className="mt-4 text-base font-bold text-[#22243c]">
                    Learning anywhere
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-[#85899a]">
                    Your learning preferences help shape a more comfortable
                    study experience wherever you are.
                  </p>
                </div>
              </aside>
            </div>
          )}

          {/* Local preview feedback */}
          {feedback && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl border border-[#e4e2f5] bg-[#f7f6ff] px-4 py-3"
            >
              <Check
                size={17}
                className="mt-0.5 shrink-0 text-[#4543a8]"
              />
              <p className="text-xs leading-5 text-[#55538c]">{feedback}</p>
              <button
                type="button"
                onClick={() => setFeedback("")}
                className="ml-auto shrink-0 text-xs font-semibold text-[#4543a8] hover:underline"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>
      </PageBody>
    </PageWrapper>
  );
};

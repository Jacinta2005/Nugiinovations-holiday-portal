"use client";

import { useState } from "react";
import { Check, Star } from "lucide-react";
import { toast } from "sonner";
import { signOut } from "@/lib/portal/actions";
import { classProfiles, type SessionUser } from "@/lib/portal/session";
import { useLearning } from "@/components/portal/LearningState";
import { PageIntro, PortalFooter } from "@/components/portal/ClassPreview";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Switch } from "@/components/ui/Choice";
import { Input, PasswordInput } from "@/components/ui/Field";
import { Modal } from "@/components/ui/Modal";

export const ProfileView = ({ user }: { user: SessionUser }) => {
  const { state } = useLearning();
  const profile = classProfiles[user.classTier];
  const [reminders, setReminders] = useState(true);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const lessons = user.classTier === "VISCOUNT" ? state.lessonsComplete : 0;
  const journey = user.classTier === "VISCOUNT" ? state.journey : "0/365 · 0%";

  return (
    <div>
      <PageIntro title="Profile and Settings" subtitle="Your little corner of the learning journey." />
      <Card>
        <div className="flex flex-wrap items-center gap-4">
          <Avatar initials={user.initials} className="size-16 text-lg" />
          <div>
            <h2 className="font-display text-2xl font-semibold">{user.name}</h2>
            <p className="text-sm text-muted">
              {profile.label} · Student · {profile.agesLabel}
            </p>
            {user.classTier === "VISCOUNT" ? <Badge tone="info" className="mt-2">Curious mind, growing every day</Badge> : null}
          </div>
        </div>
      </Card>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {[
          [String(lessons), "lessons complete"],
          [user.classTier === "VISCOUNT" ? "5 days" : "0 days", "current streak"],
          [journey.split("·")[1]?.trim() || "0%", "of your 365-day journey"],
        ].map(([value, label]) => (
          <Card key={label}>
            <p className="font-display text-3xl font-semibold text-primary">{value}</p>
            <p className="mt-1 text-sm text-muted">{label}</p>
          </Card>
        ))}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <Card>
            <h2 className="font-display text-lg font-semibold">Your account</h2>
            <div className="mt-4 space-y-4">
              <Input label="Name" value={user.name} readOnly />
              <Input label="Username" value={user.username} readOnly />
            </div>
            <p className="mt-3 text-xs text-muted">Need to change your name or class? Your tutor can help.</p>
          </Card>
          <Card>
            <h2 className="font-display text-lg font-semibold">Password and access</h2>
            <p className="mt-2 text-sm text-muted">Keep your password private. Choose one you can remember but others cannot guess.</p>
            <Button variant="secondary" className="mt-4" onClick={() => setPasswordOpen(true)}>
              Change password
            </Button>
          </Card>
        </div>
        <div className="space-y-4">
          <Card>
            <h2 className="font-display text-lg font-semibold">Your badges</h2>
            {user.classTier === "VISCOUNT" ? (
              <div className="mt-4 space-y-3">
                <div className="flex gap-3">
                  <span className="grid size-10 place-items-center rounded-2xl bg-cream text-cream-ink"><Star className="size-4" /></span>
                  <span>
                    <span className="block font-semibold">Five-day explorer</span>
                    <span className="text-sm text-muted">You learned five days in a row.</span>
                  </span>
                </div>
                <div className="flex gap-3">
                  <span className="grid size-10 place-items-center rounded-2xl bg-cream text-cream-ink"><Check className="size-4" /></span>
                  <span>
                    <span className="block font-semibold">First steps</span>
                    <span className="text-sm text-muted">You completed your first lesson.</span>
                  </span>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted">Badges will appear with the first lessons for {profile.label}.</p>
            )}
            <p className="mt-4 text-sm text-muted">Badges celebrate effort, not perfection. More discoveries are ahead!</p>
          </Card>
          <Card>
            <h2 className="font-display text-lg font-semibold">Learning preferences</h2>
            <div className="mt-4">
              <Switch checked={reminders} onCheckedChange={setReminders} label="Show learning reminders" description="A gentle nudge when you visit the portal." />
            </div>
            <Button
              className="mt-4"
              onClick={() => toast.success(reminders ? "Reminders saved." : "Reminders turned off.")}
            >
              Save preferences
            </Button>
          </Card>
        </div>
      </div>
      <Card className="mt-4 bg-primary-wash">
        <p className="font-semibold text-primary">A shared computer?</p>
        <p className="mt-1 text-sm text-muted">Sign out when you&apos;re finished so your work and learning record stay yours.</p>
      </Card>
      <form action={signOut} className="mt-4">
        <Button type="submit" variant="secondary">
          Sign out
        </Button>
      </form>
      <Modal open={passwordOpen} onOpenChange={setPasswordOpen} title="Change password" description="This demo keeps the password holiday. A real account will save a new one later.">
        <div className="space-y-3">
          <PasswordInput label="New password" name="next-password" />
          <PasswordInput label="Confirm password" name="confirm-password" />
          <Button
            type="button"
            onClick={() => {
              setPasswordOpen(false);
              toast.success("Password change saved for this demo.");
            }}
          >
            Save password
          </Button>
        </div>
      </Modal>
      <PortalFooter />
    </div>
  );
};

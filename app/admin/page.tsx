import { Logo } from "@/components/portal/Logo";
import { Button } from "@/components/ui/Button";
import { signOut } from "@/lib/portal/actions";
import { requireRole } from "@/lib/portal/get-session";
import { UserType } from "@/lib/types/users";

const AdminPage = async () => {
  const session = await requireRole(UserType.ADMIN);
  return (
    <main className="min-h-screen bg-canvas px-6 py-10 text-ink">
      <Logo />
      <h1 className="mt-10 font-display text-4xl font-semibold">Admin tools are waiting for their designs</h1>
      <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
        Signed in as {session.name}. Student and tutor workspaces are ready. Management screens will be built when the admin designs arrive.
      </p>
      <form action={signOut} className="mt-6">
        <Button type="submit" variant="secondary">
          Sign out
        </Button>
      </form>
    </main>
  );
};

export default AdminPage;

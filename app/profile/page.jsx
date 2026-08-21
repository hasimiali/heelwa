import { PageShell } from "@/components/page-shell";

export default function ProfilePage() {
  return (
    <PageShell title="My Profile" eyebrow="account">
      Connect Supabase credentials in `.env.local`, then this page can be expanded to edit username, phone, and shipping address from the `profiles` table.
    </PageShell>
  );
}

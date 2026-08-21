import { PageShell } from "@/components/page-shell";

export function AdminPlaceholder({ title }) {
  return (
    <PageShell title={`Admin ${title}`} eyebrow="admin" actionHref="/admin" actionLabel="Back to Admin">
      This Next.js admin route is ready. The detailed Supabase CRUD workflow from the Vite app can be ported into this page next without affecting the storefront.
    </PageShell>
  );
}

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function PageShell({ title, eyebrow, children, actionHref, actionLabel }) {
  return (
    <main className="min-h-screen bg-white px-5 pb-24 pt-28">
      <div className="mx-auto max-w-5xl">
        {eyebrow && <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">{eyebrow}</p>}
        <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
          {actionHref && <Button asChild><Link href={actionHref}>{actionLabel}</Link></Button>}
        </div>
        <Card className="mt-10">
          <CardHeader>
            <CardTitle className="text-xl">{title}</CardTitle>
          </CardHeader>
          <CardContent className="leading-7 text-neutral-600">{children}</CardContent>
        </Card>
      </div>
    </main>
  );
}

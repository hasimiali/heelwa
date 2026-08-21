import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HomeIntro() {
  return (
    <section className="bg-[#f7f0e8] px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-neutral-500">new season</p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-neutral-950 sm:text-6xl">
            Refined pieces for the moments that gather everyone.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-600">
            HEELWA blends modest silhouettes, comfortable fabrics, and festive detail into a ready-to-wear collection for women, men, and kids.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/products/new-in">Shop New In</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/products">View Collection</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

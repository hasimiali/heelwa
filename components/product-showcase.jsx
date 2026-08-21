"use client";

import Link from "next/link";
import { useState } from "react";
import { ProductGrid } from "@/components/product-grid";
import { Button } from "@/components/ui/button";

export function ProductShowcase({ products }) {
  const [visibleCount, setVisibleCount] = useState(6);
  const visibleProducts = products.slice(0, visibleCount);
  const canLoadMore = visibleCount < products.length;

  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500">selected pieces</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">New arrivals</h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/products/new-in">View All</Link>
          </Button>
        </div>
        <ProductGrid products={visibleProducts} />
        {canLoadMore && (
          <div className="mt-10 flex justify-center">
            <Button variant="outline" size="lg" onClick={() => setVisibleCount((count) => count + 6)}>
              Load More
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

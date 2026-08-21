import { ProductGrid } from "@/components/product-grid";
import { ProductSort } from "@/components/product-sort";

export function ProductListing({ title, products, sort }) {
  return (
    <main className="bg-white px-5 pb-24 pt-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 border-b pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">collection</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">{title}</h1>
          </div>
          <ProductSort value={sort} />
        </div>
        <div className="grid gap-10 pt-8 lg:grid-cols-[220px_1fr]">
          <aside className="hidden border-r pr-6 text-sm text-neutral-500 lg:block">Filters coming soon.</aside>
          <ProductGrid products={products} />
        </div>
      </div>
    </main>
  );
}

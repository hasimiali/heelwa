import { ProductCard } from "@/components/product-card";

export function ProductGrid({ products }) {
  if (!products?.length) return <p className="rounded-xl border border-dashed p-10 text-center text-neutral-500">No products found.</p>;

  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

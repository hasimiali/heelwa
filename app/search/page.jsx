import { ProductGrid } from "@/components/product-grid";
import { getProducts } from "@/lib/data";

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const query = params?.q || "";
  const products = await getProducts({ search: query });

  return (
    <main className="bg-white px-5 pb-24 pt-28">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">search</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">{query ? `Results for “${query}”` : "Search products"}</h1>
        <div className="mt-10"><ProductGrid products={products} /></div>
      </div>
    </main>
  );
}

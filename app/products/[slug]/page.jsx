import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductDetailActions } from "@/components/product-detail-actions";
import { formatRupiah } from "@/lib/utils";
import { getProductBySlug } from "@/lib/data";

export default async function ProductDetailPage({ params }) {
  const routeParams = await params;
  const product = await getProductBySlug(routeParams.slug);
  if (!product) notFound();

  const images = [...(product.product_images || [])].sort((a, b) => Number(Boolean(b.is_primary)) - Number(Boolean(a.is_primary)));
  const safeImages = images.length ? images : [{ id: "fallback", image_url: "/images/heelwa.jpg" }];

  return (
    <main className="bg-white pb-24 pt-28">
      <nav className="mx-auto max-w-7xl px-5 text-sm text-neutral-500">{product.categories?.name || "Collection"} / {product.brands?.name || "HEELWA"} / {product.name}</nav>
      <section className="mx-auto mt-6 max-w-7xl px-5">
        <div className="flex gap-4 overflow-x-auto pb-4">
          {safeImages.map((image) => (
            <div key={image.id} className="relative aspect-[3/4] w-[80%] shrink-0 overflow-hidden rounded-2xl bg-neutral-100 sm:w-[45%] lg:w-[31%]">
              <Image src={image.image_url} alt={product.name} fill className="object-cover" sizes="(min-width: 1024px) 33vw, 80vw" />
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1fr_420px]">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">{product.name}</h1>
          <p className="mt-6 max-w-2xl leading-8 text-neutral-600">{product.description || "A curated HEELWA piece designed for comfort, modest styling, and everyday elegance."}</p>
        </div>
        <aside className="rounded-2xl border p-6 shadow-sm">
          <p className="text-3xl font-semibold">{formatRupiah(product.base_price)}</p>
          <ProductDetailActions product={product} />
        </aside>
      </section>
    </main>
  );
}

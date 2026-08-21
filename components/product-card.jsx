import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { formatRupiah } from "@/lib/utils";

export function ProductCard({ product }) {
  const images = product?.product_images || [];
  const primaryImage = images.find((image) => image?.is_primary)?.image_url || images[0]?.image_url || "/images/heelwa.jpg";

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <Card className="overflow-hidden border-neutral-200 bg-white shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
        <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
          <Image src={primaryImage} alt={product.name} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(min-width: 1024px) 25vw, 50vw" />
        </div>
        <CardContent className="p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">{product.categories?.name || "HEELWA"}</p>
          <h3 className="mt-2 line-clamp-2 font-semibold text-neutral-950">{product.name}</h3>
          <p className="mt-3 font-bold">{formatRupiah(product.base_price)}</p>
        </CardContent>
      </Card>
    </Link>
  );
}

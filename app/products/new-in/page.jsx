import { ProductListing } from "@/components/product-listing";
import { getProducts } from "@/lib/data";

export default async function NewInPage({ searchParams }) {
  const params = await searchParams;
  const sort = params?.sort || "newest";
  const products = await getProducts({ newest: true, sort });

  return <ProductListing title="New Arrivals" products={products} sort={sort} />;
}

import { ProductListing } from "@/components/product-listing";
import { getProducts } from "@/lib/data";

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const sort = params?.sort || "newest";
  const products = await getProducts({ sort });

  return <ProductListing title="All Products" products={products} sort={sort} />;
}

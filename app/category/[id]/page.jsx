import { ProductListing } from "@/components/product-listing";
import { getCategoryName, getProducts } from "@/lib/data";

export default async function CategoryPage({ params, searchParams }) {
  const routeParams = await params;
  const queryParams = await searchParams;
  const sort = queryParams?.sort || "newest";
  const [title, products] = await Promise.all([
    getCategoryName(routeParams.id),
    getProducts({ categoryId: routeParams.id, sort }),
  ]);

  return <ProductListing title={title} products={products} sort={sort} />;
}

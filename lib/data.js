import { supabase } from "@/lib/supabase/client";

export const fallbackCategories = [
  { id: "women", name: "Women", parent_id: null },
  { id: "men", name: "Men", parent_id: null },
  { id: "kids", name: "Kids", parent_id: null },
];

export const fallbackProducts = [
  {
    id: "raya-women",
    name: "Raya Series Dress",
    slug: "raya-series-dress",
    description: "Elegant festive wear with soft flow and refined detailing.",
    base_price: 349000,
    categories: { name: "Women" },
    brands: { name: "HEELWA" },
    product_images: [{ id: "women", image_url: "/images/women.jpg", is_primary: true }],
    product_variants: [
      { id: "rw-s", color: "Ivory", size: "S", stock_quantity: 8 },
      { id: "rw-m", color: "Ivory", size: "M", stock_quantity: 10 },
      { id: "rw-l", color: "Sage", size: "L", stock_quantity: 4 },
    ],
  },
  {
    id: "raya-men",
    name: "Modern Kurta Set",
    slug: "modern-kurta-set",
    description: "Clean tailoring for daily wear and special gatherings.",
    base_price: 299000,
    categories: { name: "Men" },
    brands: { name: "HEELWA" },
    product_images: [{ id: "men", image_url: "/images/men.jpg", is_primary: true }],
    product_variants: [
      { id: "rm-m", color: "Black", size: "M", stock_quantity: 7 },
      { id: "rm-l", color: "Black", size: "L", stock_quantity: 6 },
    ],
  },
  {
    id: "kids-raya",
    name: "Little Raya Outfit",
    slug: "little-raya-outfit",
    description: "Comfortable kidswear with a playful festive finish.",
    base_price: 189000,
    categories: { name: "Kids" },
    brands: { name: "HEELWA" },
    product_images: [{ id: "kids", image_url: "/images/kids.jpg", is_primary: true }],
    product_variants: [
      { id: "kr-4", color: "Cream", size: "4Y", stock_quantity: 9 },
      { id: "kr-6", color: "Cream", size: "6Y", stock_quantity: 5 },
    ],
  },
];

export async function getCategories() {
  if (!supabase) return fallbackCategories;

  const { data, error } = await supabase.from("categories").select("*").order("name");
  if (error) return fallbackCategories;
  return data?.length ? data : fallbackCategories;
}

export async function getProducts({ categoryId, newest = false, search = "", sort = "newest" } = {}) {
  if (!supabase) return filterFallbackProducts({ categoryId, search, sort });

  let query = supabase
    .from("products")
    .select("*, product_images ( id, image_url, is_primary ), categories ( name ), brands ( name ), product_variants ( id, color, size, stock_quantity )")
    .eq("is_active", true);

  if (categoryId) {
    const { data: children } = await supabase.from("categories").select("id").eq("parent_id", categoryId);
    query = query.in("category_id", [categoryId, ...(children?.map((child) => child.id) || [])]);
  }

  if (search) query = query.ilike("name", `%${search}%`);

  if (sort === "price_low") query = query.order("base_price", { ascending: true });
  else if (sort === "price_high") query = query.order("base_price", { ascending: false });
  else query = query.order("created_at", { ascending: false });

  const { data, error } = await query;
  if (error) return filterFallbackProducts({ categoryId, search, sort });
  return data || [];
}

export async function getProductBySlug(slug) {
  if (!supabase) return fallbackProducts.find((product) => product.slug === slug) || null;

  const { data, error } = await supabase
    .from("products")
    .select("*, categories ( name ), brands ( name ), product_images ( id, image_url, is_primary ), product_variants ( id, color, size, stock_quantity )")
    .eq("slug", slug)
    .single();

  if (error) return fallbackProducts.find((product) => product.slug === slug) || null;
  return data;
}

export async function getCategoryName(categoryId) {
  const fallback = fallbackCategories.find((category) => category.id === categoryId)?.name || "Category";
  if (!supabase) return fallback;

  const { data, error } = await supabase.from("categories").select("name").eq("id", categoryId).single();
  if (error) return fallback;
  return data?.name || fallback;
}

function filterFallbackProducts({ categoryId, search, sort }) {
  let products = [...fallbackProducts];

  if (categoryId) {
    const categoryName = fallbackCategories.find((category) => category.id === categoryId)?.name;
    products = categoryName ? products.filter((product) => product.categories?.name === categoryName) : products;
  }

  if (search) {
    products = products.filter((product) => product.name.toLowerCase().includes(search.toLowerCase()));
  }

  if (sort === "price_low") products.sort((a, b) => a.base_price - b.base_price);
  if (sort === "price_high") products.sort((a, b) => b.base_price - a.base_price);

  return products;
}

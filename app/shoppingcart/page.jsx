import { PageShell } from "@/components/page-shell";

export default function ShoppingCartPage() {
  return (
    <PageShell title="Shopping Cart" eyebrow="cart" actionHref="/checkout" actionLabel="Checkout">
      Cart integration is ready to connect to the existing `carts` and `cart_items` Supabase tables. Product detail add-to-cart already writes to those tables when credentials are configured.
    </PageShell>
  );
}

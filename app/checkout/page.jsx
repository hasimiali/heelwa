import { PageShell } from "@/components/page-shell";

export default function CheckoutPage() {
  return (
    <PageShell title="Checkout" eyebrow="order" actionHref="/payment" actionLabel="Continue to Payment">
      Checkout page placeholder for shipping review, order creation, and Midtrans/Snap payment handoff.
    </PageShell>
  );
}

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const links = [
  ["Brands", "/admin/brands"],
  ["Categories", "/admin/categories"],
  ["Products", "/admin/product"],
  ["Kasir", "/admin/kasir"],
  ["Stocks", "/admin/stocks"],
  ["Inventory Log", "/admin/inventory-log"],
  ["Payment Status", "/admin/payment-status"],
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-neutral-50 px-5 pb-24 pt-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">admin</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Admin Dashboard</h1>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map(([label, href]) => (
            <Link key={href} href={href}>
              <Card className="transition hover:-translate-y-1 hover:shadow-lg">
                <CardHeader><CardTitle>{label}</CardTitle></CardHeader>
                <CardContent className="text-sm text-neutral-500">Manage {label.toLowerCase()}.</CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

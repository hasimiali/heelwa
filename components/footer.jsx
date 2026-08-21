import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-neutral-950 px-6 py-14 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-2xl font-semibold tracking-[0.25em]">HEELWA</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-neutral-400">Modern modest wear for family celebrations and everyday elegance.</p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-neutral-300">
          <Link href="/terms-conditions" className="hover:text-white">Terms</Link>
          <Link href="/products" className="hover:text-white">Products</Link>
          <Link href="/login" className="hover:text-white">Login</Link>
          <a href="https://treaplabs.com" target="_blank" rel="noreferrer" className="hover:text-white">Created by TreapLabs</a>
        </div>
      </div>
    </footer>
  );
}

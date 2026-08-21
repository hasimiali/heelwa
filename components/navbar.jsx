"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Menu, Search, ShoppingCart, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export function Navbar({ categories = [] }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);
  const [addressOpen, setAddressOpen] = useState(false);

  const forceWhite = pathname !== "/" || isScrolled;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!supabase) return;

    let mounted = true;
    async function loadUser() {
      const { data } = await supabase.auth.getUser();
      if (!mounted) return;
      setUser(data?.user || null);
    }

    loadUser();
    const { data } = supabase.auth.onAuthStateChange(() => loadUser());

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  const topCategories = useMemo(() => categories.filter((category) => !category.parent_id), [categories]);

  function submitSearch(event) {
    event.preventDefault();
    if (!search.trim()) return;
    router.push(`/search?q=${encodeURIComponent(search.trim())}`);
    setSearch("");
  }

  async function handleCart() {
    if (!user || !supabase) {
      router.push("/login?from=/shoppingcart");
      return;
    }

    const { data: profile } = await supabase.from("profiles").select("street, city, state, zip, country").eq("id", user.id).single();
    const hasAddress = profile?.street && profile?.city && profile?.state && profile?.zip && profile?.country;

    if (!hasAddress) {
      setAddressOpen(true);
      return;
    }

    router.push("/shoppingcart");
  }

  return (
    <>
      <header className={cn("fixed inset-x-0 top-0 z-40 transition", forceWhite ? "bg-white/95 shadow-sm backdrop-blur" : "bg-transparent")}>
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6">
          <div className="flex items-center gap-3 md:hidden">
            <MobileMenu categories={topCategories} forceWhite={forceWhite} />
          </div>

          <form onSubmit={submitSearch} className="hidden w-64 items-center gap-2 rounded-full bg-white/15 px-3 py-2 md:flex">
            <Search className={cn("h-4 w-4", forceWhite ? "text-neutral-600" : "text-white")} />
            <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search" className={cn("h-7 border-0 bg-transparent p-0 shadow-none focus-visible:ring-0", forceWhite ? "text-neutral-950 placeholder:text-neutral-500" : "text-white placeholder:text-white/80")} />
          </form>

          <nav className="hidden items-center gap-7 md:flex">
            <NavLink href="/products/new-in" forceWhite={forceWhite}>New In</NavLink>
            <Link href="/" className="mx-2">
              <Image src="/images/logos/heelwa.png" alt="HEELWA" width={120} height={52} className={cn("h-11 w-auto", forceWhite ? "" : "brightness-0 invert")} priority />
            </Link>
            {topCategories.map((category) => (
              <NavLink key={category.id} href={`/category/${category.id}`} forceWhite={forceWhite}>{category.name}</NavLink>
            ))}
          </nav>

          <Link href="/" className="absolute left-1/2 -translate-x-1/2 md:hidden">
            <Image src="/images/logos/heelwa.png" alt="HEELWA" width={105} height={42} className={cn("h-9 w-auto", forceWhite ? "" : "brightness-0 invert")} priority />
          </Link>

          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="icon" className={cn(forceWhite ? "text-neutral-950" : "text-white hover:text-neutral-950")}>
              <Link href={user ? "/profile" : "/login"} aria-label="Account"><User className="h-5 w-5" /></Link>
            </Button>
            <Button onClick={handleCart} variant="ghost" size="icon" className={cn(forceWhite ? "text-neutral-950" : "text-white hover:text-neutral-950")} aria-label="Cart">
              <ShoppingCart className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <Dialog open={addressOpen} onOpenChange={setAddressOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Alamat Belum Lengkap</DialogTitle>
            <DialogDescription>Silakan isi alamat terlebih dahulu sebelum melakukan transaksi.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddressOpen(false)}>Nanti</Button>
            <Button onClick={() => router.push("/profile")}>Isi Alamat</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function NavLink({ href, forceWhite, children }) {
  return <Link href={href} className={cn("text-sm font-semibold transition", forceWhite ? "text-neutral-950 hover:text-neutral-600" : "text-white hover:text-white/75")}>{children}</Link>;
}

function MobileMenu({ categories, forceWhite }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className={cn(forceWhite ? "text-neutral-950" : "text-white hover:text-neutral-950")}><Menu className="h-5 w-5" /></Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0">
        <SheetHeader className="border-b px-6 py-5">
          <SheetTitle className="text-sm uppercase tracking-[0.25em]">Menu</SheetTitle>
        </SheetHeader>
        <div className="flex flex-col text-sm uppercase tracking-wide">
          <Link className="border-b px-6 py-4" href="/products/new-in">New In</Link>
          {categories.map((category) => <Link key={category.id} className="border-b px-6 py-4" href={`/category/${category.id}`}>{category.name}</Link>)}
          <Link className="border-b px-6 py-4" href="/login">Log In</Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}

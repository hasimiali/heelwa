"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export function ProductDetailActions({ product }) {
  const router = useRouter();
  const variants = product?.product_variants || [];
  const [selectedColor, setSelectedColor] = useState(variants[0]?.color || null);
  const [selectedSize, setSelectedSize] = useState(variants.find((variant) => variant.stock_quantity > 0)?.size || null);
  const [adding, setAdding] = useState(false);
  const colors = useMemo(() => [...new Set(variants.map((variant) => variant.color).filter(Boolean))], [variants]);
  const sizes = variants.filter((variant) => variant.color === selectedColor);

  async function addToCart() {
    if (!selectedColor || !selectedSize) return;
    if (!supabase) {
      router.push(`/login?from=/products/${product.slug}`);
      return;
    }

    setAdding(true);
    const { data } = await supabase.auth.getUser();
    const user = data?.user;

    if (!user) {
      setAdding(false);
      router.push(`/register?from=/products/${product.slug}`);
      return;
    }

    const variant = variants.find((item) => item.color === selectedColor && item.size === selectedSize);
    if (!variant || variant.stock_quantity <= 0) {
      setAdding(false);
      return;
    }

    let { data: cart } = await supabase.from("carts").select("*").eq("user_id", user.id).single();
    if (!cart) {
      const { data: newCart } = await supabase.from("carts").insert({ user_id: user.id }).select().single();
      cart = newCart;
    }

    if (!cart) {
      setAdding(false);
      return;
    }

    const { data: existingItem } = await supabase.from("cart_items").select("*").eq("cart_id", cart.id).eq("variant_id", variant.id).single();
    if (existingItem) await supabase.from("cart_items").update({ quantity: existingItem.quantity + 1 }).eq("id", existingItem.id);
    else await supabase.from("cart_items").insert({ cart_id: cart.id, variant_id: variant.id, quantity: 1 });

    router.push("/shoppingcart");
    setAdding(false);
  }

  return (
    <div>
      <div className="mt-8">
        <h3 className="text-sm font-medium">Variant</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {colors.map((color) => (
            <button key={color} onClick={() => { setSelectedColor(color); setSelectedSize(null); }} className={cn("rounded-md border px-3 py-2 text-sm", selectedColor === color ? "border-neutral-950 bg-neutral-950 text-white" : "border-neutral-300")}>{color}</button>
          ))}
        </div>
      </div>
      <div className="mt-8">
        <h3 className="text-sm font-medium">Size</h3>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {sizes.map((size) => (
            <button key={`${size.color}-${size.size}`} disabled={size.stock_quantity <= 0} onClick={() => setSelectedSize(size.size)} className={cn("rounded-md border p-2 text-sm", selectedSize === size.size ? "border-neutral-950 bg-neutral-950 text-white" : "border-neutral-300", size.stock_quantity <= 0 && "cursor-not-allowed bg-neutral-100 text-neutral-400")}>{size.size}</button>
          ))}
        </div>
      </div>
      <Button onClick={addToCart} disabled={!selectedColor || !selectedSize || adding} size="lg" className="mt-10 w-full">
        {adding ? "Adding..." : "Tambahkan ke keranjang"}
      </Button>
    </div>
  );
}

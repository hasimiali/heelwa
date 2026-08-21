import { Hero } from "@/components/hero";
import { HomeIntro } from "@/components/home-intro";
import { ProductShowcase } from "@/components/product-showcase";
import { Footer } from "@/components/footer";
import { getProducts } from "@/lib/data";

export default async function HomePage() {
  const products = await getProducts({ newest: true });

  return (
    <main>
      <Hero />
      <HomeIntro />
      <ProductShowcase products={products} />
      <Footer />
    </main>
  );
}

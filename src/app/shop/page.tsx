import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/shop/ProductCard";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop exclusive Deepak Doddera merchandise — vinyl, apparel, accessories, and more.",
};

export default function ShopPage() {
  const products = getProducts();

  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          title="Shop"
          subtitle="Exclusive merchandise and music"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}

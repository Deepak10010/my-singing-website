import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { getProducts } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export function ShopTeaser() {
  const products = getProducts()
    .filter((p) => p.inStock)
    .slice(0, 4);

  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          title="Shop"
          subtitle="Exclusive merchandise and music"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/shop/${product.slug}`}
              className="group overflow-hidden rounded-xl bg-surface-800 transition-all duration-300 hover:bg-surface-700"
            >
              <div className="relative aspect-square bg-surface-700">
                <div className="flex h-full w-full items-center justify-center text-sm text-cream-200/30">
                  Product Image
                </div>
                {product.badge && (
                  <div className="absolute left-3 top-3">
                    <Badge text={product.badge} />
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold text-cream-50 group-hover:text-gold-400 transition-colors">
                  {product.name}
                </h3>
                <p className="mt-1 text-sm text-gold-400 font-medium">
                  {formatCurrency(product.price)}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button variant="secondary" href="/shop">
            Visit Shop
          </Button>
        </div>
      </Container>
    </section>
  );
}

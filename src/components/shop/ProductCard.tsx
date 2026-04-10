import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/utils";
import type { Product } from "@/types/product";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group overflow-hidden rounded-xl bg-surface-800 transition-all duration-300 hover:bg-surface-700 hover:shadow-lg hover:shadow-black/20"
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
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <Badge text="Sold Out" variant="sold-out" />
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs uppercase tracking-wider text-cream-200/60">
          {product.category}
        </p>
        <h3 className="mt-1 text-sm font-semibold text-cream-50 transition-colors group-hover:text-gold-400">
          {product.name}
        </h3>
        <p className="mt-2 text-sm font-medium text-gold-400">
          {formatCurrency(product.price)}
        </p>
      </div>
    </Link>
  );
}

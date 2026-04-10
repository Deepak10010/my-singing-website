"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/utils";
import type { Product } from "@/types/product";

export function ProductDetail({ product }: { product: Product }) {
  const { addItem, dispatch } = useCart();
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants?.[0]?.id
  );
  const [added, setAdded] = useState(false);

  const variant = product.variants?.find((v) => v.id === selectedVariant);
  const price = variant?.price ?? product.price;
  const inStock = variant ? variant.inStock : product.inStock;

  function handleAddToCart() {
    addItem({
      productId: product.id,
      variantId: variant?.id,
      name: product.name,
      variantName: variant?.name,
      price,
      quantity: 1,
      image: product.images[0] || "",
    });
    setAdded(true);
    dispatch({ type: "OPEN_CART" });
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="grid gap-10 md:grid-cols-2">
      {/* Images */}
      <div className="space-y-4">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-surface-800">
          <div className="flex h-full w-full items-center justify-center text-lg text-cream-200/30">
            Product Image
          </div>
          {product.badge && (
            <div className="absolute left-4 top-4">
              <Badge text={product.badge} />
            </div>
          )}
        </div>
        {product.images.length > 1 && (
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((_, i) => (
              <div
                key={i}
                className="aspect-square rounded-lg bg-surface-800"
              >
                <div className="flex h-full w-full items-center justify-center text-xs text-cream-200/30">
                  {i + 1}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Details */}
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-gold-400">
          {product.category}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-cream-50">
          {product.name}
        </h1>
        <p className="mt-4 text-2xl font-bold text-gold-400">
          {formatCurrency(price)}
        </p>

        <p className="mt-6 text-cream-200 leading-relaxed">
          {product.description}
        </p>

        {/* Variants */}
        {product.variants && product.variants.length > 0 && (
          <div className="mt-8">
            <h3 className="mb-3 text-sm font-medium text-cream-100">
              Options
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVariant(v.id)}
                  disabled={!v.inStock}
                  className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                    selectedVariant === v.id
                      ? "border-gold-500 bg-gold-500/10 text-gold-400"
                      : v.inStock
                        ? "border-surface-600 text-cream-200 hover:border-gold-500/50"
                        : "border-surface-600/50 text-cream-200/30 cursor-not-allowed"
                  }`}
                >
                  {v.name}
                  {!v.inStock && " (Sold Out)"}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Add to Cart */}
        <div className="mt-8">
          {inStock ? (
            <Button
              onClick={handleAddToCart}
              className="w-full sm:w-auto"
            >
              {added ? "Added to Cart!" : "Add to Cart"}
            </Button>
          ) : (
            <Button className="w-full cursor-not-allowed opacity-50 sm:w-auto" disabled>
              Sold Out
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

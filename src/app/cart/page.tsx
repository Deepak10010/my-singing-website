"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/utils";

export default function CartPage() {
  const { state, subtotal, removeItem, updateQuantity, clearCart } = useCart();

  return (
    <section className="py-24">
      <Container className="max-w-4xl">
        <SectionHeading title="Your Cart" />

        {state.items.length === 0 ? (
          <div className="py-20 text-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1}
              stroke="currentColor"
              className="mx-auto mb-6 h-20 w-20 text-surface-600"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>
            <h2 className="font-display text-2xl font-bold text-cream-50">
              Your cart is empty
            </h2>
            <p className="mt-2 text-cream-200">
              Browse the shop and find something you love.
            </p>
            <Button href="/shop" className="mt-6">
              Browse Shop
            </Button>
          </div>
        ) : (
          <>
            {/* Cart items */}
            <div className="space-y-4">
              {state.items.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId || ""}`}
                  className="flex flex-col gap-4 rounded-xl bg-surface-800 p-5 sm:flex-row sm:items-center"
                >
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-surface-700">
                    <div className="flex h-full w-full items-center justify-center text-xs text-cream-200/30">
                      IMG
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-cream-50">{item.name}</h3>
                    {item.variantName && (
                      <p className="text-sm text-cream-200">
                        {item.variantName}
                      </p>
                    )}
                    <p className="text-sm text-gold-400">
                      {formatCurrency(item.price)}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.quantity - 1,
                            item.variantId
                          )
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-700 text-cream-100 transition-colors hover:bg-surface-600"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-cream-50">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.quantity + 1,
                            item.variantId
                          )
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-700 text-cream-100 transition-colors hover:bg-surface-600"
                      >
                        +
                      </button>
                    </div>
                    <span className="w-20 text-right font-medium text-gold-400">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                    <button
                      onClick={() =>
                        removeItem(item.productId, item.variantId)
                      }
                      className="p-1 text-cream-200/60 transition-colors hover:text-error"
                      aria-label="Remove item"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="h-5 w-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="mt-8 rounded-xl bg-surface-800 p-6">
              <div className="flex items-center justify-between border-b border-surface-600 pb-4">
                <span className="text-cream-200">Subtotal</span>
                <span className="text-xl font-bold text-gold-400">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <p className="mt-3 text-xs text-cream-200/60">
                Shipping and taxes calculated at checkout.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
                <button
                  onClick={clearCart}
                  className="text-sm text-cream-200/60 transition-colors hover:text-error"
                >
                  Clear Cart
                </button>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button variant="secondary" href="/shop">
                    Continue Shopping
                  </Button>
                  <Button href="/checkout">Proceed to Checkout</Button>
                </div>
              </div>
            </div>
          </>
        )}
      </Container>
    </section>
  );
}

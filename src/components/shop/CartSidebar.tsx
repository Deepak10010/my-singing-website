"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function CartSidebar() {
  const { state, dispatch, totalItems, subtotal, removeItem, updateQuantity } =
    useCart();

  useEffect(() => {
    if (state.isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [state.isOpen]);

  if (!state.isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={() => dispatch({ type: "CLOSE_CART" })}
      />

      {/* Sidebar */}
      <div className="absolute right-0 top-0 flex h-full w-full max-w-md animate-slide-right flex-col bg-surface-900 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-surface-600 px-6 py-5">
          <h2 className="font-display text-xl font-bold text-cream-50">
            Your Cart ({totalItems})
          </h2>
          <button
            onClick={() => dispatch({ type: "CLOSE_CART" })}
            className="p-1 text-cream-200 transition-colors hover:text-gold-400"
            aria-label="Close cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {state.items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1}
                stroke="currentColor"
                className="mb-4 h-16 w-16 text-surface-600"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>
              <p className="text-cream-200">Your cart is empty</p>
              <Button
                variant="secondary"
                href="/shop"
                className="mt-4"
                onClick={() => dispatch({ type: "CLOSE_CART" })}
              >
                Browse Shop
              </Button>
            </div>
          ) : (
            <ul className="space-y-4">
              {state.items.map((item) => (
                <li
                  key={`${item.productId}-${item.variantId || ""}`}
                  className="flex gap-4 rounded-lg bg-surface-800 p-3"
                >
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-surface-700">
                    <div className="flex h-full w-full items-center justify-center text-xs text-cream-200/40">
                      IMG
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-cream-50">
                        {item.name}
                      </h3>
                      {item.variantName && (
                        <p className="text-xs text-cream-200">
                          {item.variantName}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.quantity - 1,
                              item.variantId
                            )
                          }
                          className="flex h-6 w-6 items-center justify-center rounded bg-surface-700 text-cream-100 transition-colors hover:bg-surface-600"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-sm text-cream-50">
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
                          className="flex h-6 w-6 items-center justify-center rounded bg-surface-700 text-cream-100 transition-colors hover:bg-surface-600"
                        >
                          +
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gold-400">
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                        <button
                          onClick={() =>
                            removeItem(item.productId, item.variantId)
                          }
                          className="text-cream-200/60 transition-colors hover:text-error"
                          aria-label="Remove item"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="h-4 w-4"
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
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div className="border-t border-surface-600 px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-cream-200">Subtotal</span>
              <span className="text-lg font-semibold text-gold-400">
                {formatCurrency(subtotal)}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <Link
                href="/cart"
                onClick={() => dispatch({ type: "CLOSE_CART" })}
                className="inline-flex w-full items-center justify-center rounded-full border border-gold-500 px-6 py-3 text-sm font-medium tracking-wide text-gold-500 transition-colors duration-200 hover:bg-gold-500/10"
              >
                View Cart
              </Link>
              <Link
                href="/checkout"
                onClick={() => dispatch({ type: "CLOSE_CART" })}
                className="inline-flex w-full items-center justify-center rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold tracking-wide text-surface-950 transition-colors duration-200 hover:bg-gold-400"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

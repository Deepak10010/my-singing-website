"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/utils";

export default function CheckoutPage() {
  const { state, subtotal, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Placeholder — integrate Stripe here later
    setSubmitted(true);
    clearCart();
  }

  if (submitted) {
    return (
      <section className="py-24">
        <Container className="max-w-2xl text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="mx-auto mb-6 h-20 w-20 text-success"
          >
            <path
              fillRule="evenodd"
              d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z"
              clipRule="evenodd"
            />
          </svg>
          <h1 className="font-display text-4xl font-bold text-cream-50">
            Order Placed!
          </h1>
          <p className="mt-4 text-lg text-cream-200">
            Thank you for your purchase. You&apos;ll receive a confirmation
            email shortly.
          </p>
          <Button href="/shop" className="mt-8">
            Continue Shopping
          </Button>
        </Container>
      </section>
    );
  }

  if (state.items.length === 0) {
    return (
      <section className="py-24">
        <Container className="max-w-2xl text-center">
          <SectionHeading title="Checkout" />
          <p className="text-cream-200">Your cart is empty.</p>
          <Button href="/shop" className="mt-6">
            Browse Shop
          </Button>
        </Container>
      </section>
    );
  }

  const inputClasses =
    "w-full rounded-lg border border-surface-600 bg-surface-800 px-4 py-3 text-cream-50 placeholder-cream-200/40 transition-colors focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500";

  return (
    <section className="py-24">
      <Container className="max-w-5xl">
        <SectionHeading title="Checkout" />

        <div className="grid gap-10 lg:grid-cols-5">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-3">
            <div>
              <h3 className="mb-4 font-display text-lg font-semibold text-cream-50">
                Contact Information
              </h3>
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="firstName" className="mb-2 block text-sm font-medium text-cream-100">
                      First Name
                    </label>
                    <input type="text" id="firstName" name="firstName" required className={inputClasses} placeholder="Jane" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="mb-2 block text-sm font-medium text-cream-100">
                      Last Name
                    </label>
                    <input type="text" id="lastName" name="lastName" required className={inputClasses} placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-cream-100">
                    Email
                  </label>
                  <input type="email" id="email" name="email" required className={inputClasses} placeholder="jane@example.com" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4 font-display text-lg font-semibold text-cream-50">
                Shipping Address
              </h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor="address" className="mb-2 block text-sm font-medium text-cream-100">
                    Street Address
                  </label>
                  <input type="text" id="address" name="address" required className={inputClasses} placeholder="123 Main St" />
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="city" className="mb-2 block text-sm font-medium text-cream-100">
                      City
                    </label>
                    <input type="text" id="city" name="city" required className={inputClasses} placeholder="New York" />
                  </div>
                  <div>
                    <label htmlFor="state" className="mb-2 block text-sm font-medium text-cream-100">
                      State
                    </label>
                    <input type="text" id="state" name="state" required className={inputClasses} placeholder="NY" />
                  </div>
                  <div>
                    <label htmlFor="zip" className="mb-2 block text-sm font-medium text-cream-100">
                      ZIP Code
                    </label>
                    <input type="text" id="zip" name="zip" required className={inputClasses} placeholder="10001" />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4 font-display text-lg font-semibold text-cream-50">
                Payment
              </h3>
              <div className="rounded-lg border border-surface-600 bg-surface-800 p-6 text-center">
                <p className="text-sm text-cream-200">
                  Payment integration coming soon. This is a demo checkout.
                </p>
              </div>
            </div>

            <Button type="submit" className="w-full">
              Place Order &mdash; {formatCurrency(subtotal)}
            </Button>
          </form>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 rounded-xl bg-surface-800 p-6">
              <h3 className="mb-4 font-display text-lg font-semibold text-cream-50">
                Order Summary
              </h3>
              <ul className="space-y-3">
                {state.items.map((item) => (
                  <li
                    key={`${item.productId}-${item.variantId || ""}`}
                    className="flex items-center justify-between text-sm"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="text-cream-100">{item.name}</span>
                      {item.variantName && (
                        <span className="text-cream-200/60">
                          {" "}
                          ({item.variantName})
                        </span>
                      )}
                      <span className="text-cream-200/60">
                        {" "}
                        &times; {item.quantity}
                      </span>
                    </div>
                    <span className="ml-4 font-medium text-cream-100">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-surface-600 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-cream-200">Subtotal</span>
                  <span className="font-semibold text-cream-50">
                    {formatCurrency(subtotal)}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-cream-200">Shipping</span>
                  <span className="text-sm text-cream-200/60">
                    Calculated at next step
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-surface-600 pt-4">
                  <span className="font-semibold text-cream-50">Total</span>
                  <span className="text-xl font-bold text-gold-400">
                    {formatCurrency(subtotal)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

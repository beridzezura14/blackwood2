"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { useCart } from "../components/Cart";

const action = "block w-full bg-[#171714] px-6 py-5 text-center text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-black/80";
const heading = "font-unbounded text-lg font-medium tracking-[-0.035em]";

function Field({ label, type = "text", optional = false }: {
  label: string;
  type?: "text" | "email" | "tel";
  optional?: boolean;
}) {
  return (
    <label className="block min-w-0 text-sm">
      {label}
      {optional && <span className="text-black/55"> (optional)</span>}
      <input
        type={type}
        required={!optional}
        pattern={type === "text" && !optional ? ".*\\S.*" : undefined}
        title={type === "text" && !optional ? "Enter a value other than spaces." : undefined}
        className="mt-2 block w-full border border-black/20 bg-transparent px-4 py-3 text-base outline-offset-2 focus:outline-[#171714] user-invalid:border-red-800"
      />
    </label>
  );
}

export default function CheckoutPage() {
  const { ready, items, count, subtotal } = useCart();
  const [confirmation, setConfirmation] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-[#f1eee7] px-6 pt-36 pb-24 text-[#171714] md:px-10 lg:px-14 lg:pt-44">
      <div className="mx-auto max-w-[1280px]">
        <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-black/60">Demo checkout</p>
        {!ready ? (
          <p role="status">Loading your bag...</p>
        ) : confirmation !== null || !count ? (
          <section className="border-t border-black/15 py-16 text-center" role="status">
            {confirmation !== null && (
              <Check aria-hidden strokeWidth={1.25} className="mx-auto mb-8 size-16 rounded-full border border-black/20 p-4" />
            )}
            <h1 className="font-unbounded text-3xl tracking-[-0.04em] md:text-5xl">
              {confirmation !== null ? "Demo complete" : "Your bag is empty"}
            </h1>
            <p className="mx-auto mt-6 max-w-md text-sm leading-6 text-black/65">
              {confirmation !== null
                ? `Your demo total was $${confirmation}. No order was sent or payment taken. Your items are still in your bag.`
                : "Choose a piece from the collection to try checkout."}
            </p>
            <Link className={`${action} mx-auto mt-10 max-w-xs`} href="/products">Continue shopping</Link>
          </section>
        ) : (
          <>
            <h1 className="font-unbounded text-4xl tracking-[-0.04em] md:text-6xl">Checkout</h1>
            <p className="mt-5 text-sm leading-6 text-black/65">
              Use sample details. No real order or payment will be processed.
            </p>
            <form
              autoComplete="off"
              onSubmit={(event) => {
                event.preventDefault();
                if (!count || !event.currentTarget.reportValidity()) return;
                setConfirmation(subtotal);
                window.scrollTo({ top: 0, behavior: "instant" });
              }}
              className="mt-10 grid items-start gap-10 border-t border-black/15 pt-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20"
            >
              <div className="min-w-0 space-y-10">
                <fieldset className="min-w-0 space-y-5">
                  <legend className={heading}>Contact information</legend>
                  <Field label="Full name" />
                  <Field label="Email address" type="email" />
                  <Field label="Phone number" type="tel" optional />
                </fieldset>
                <fieldset className="min-w-0 space-y-5 border-t border-black/15">
                  <legend className={`${heading} float-left mb-6 w-full pt-8`}>Shipping address</legend>
                  <Field label="Street address" />
                  <Field label="Apartment or suite" optional />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="City" />
                    <Field label="State or region" optional />
                    <Field label="Postal code" />
                    <Field label="Country" />
                  </div>
                </fieldset>
              </div>
              <section className="min-w-0 bg-[#e9e5dc] p-5 sm:p-8">
                <h2 className={heading}>Order summary</h2>
                <ul className="mt-5 divide-y divide-black/10">
                  {items.map(({ product, quantity }) => (
                    <li key={product.id} className="flex items-center gap-3 py-5 text-sm sm:gap-5">
                      <img src={product.image} alt="" className="h-20 w-16 shrink-0 object-cover sm:h-24 sm:w-20" />
                      <div className="flex-1">
                        <p className="font-medium">{product.name}</p>
                        <p className="mt-2 text-xs text-black/60">{quantity} &times; ${product.price}</p>
                      </div>
                      <span className="tabular-nums">${product.price * quantity}</span>
                    </li>
                  ))}
                </ul>
                <div className="mb-8 flex items-center justify-between border-t border-black/15 pt-6">
                  <span>Demo total</span>
                  <span className={heading}>${subtotal}</span>
                </div>
                <button type="submit" className={action}>Place Order</button>
                <p className="mt-4 text-center text-xs text-black/60">Demo only. No payment or order will be processed.</p>
              </section>
            </form>
          </>
        )}
      </div>
    </main>
  );
}

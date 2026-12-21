"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { useHydrated } from "./useHydrated";
import { products, demoOutOfStock } from "../products/products";
import { featuredProducts } from "../products/featured";

const catalog = [...products, ...featuredProducts];
const storageKey = "blackwood.bag";
type Quantities = Record<string, number>;

function readBag(): Quantities {
  if (typeof window === "undefined") return {};
  const restored: Quantities = {};
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? "{}");
    for (const { id } of catalog) {
      const amount = saved?.[id];
      if (!demoOutOfStock.has(String(id)) && Number.isSafeInteger(amount) && amount > 0) restored[id] = amount;
    }
  } catch {
    // Storage may be unavailable or contain invalid data.
  }
  return restored;
}

function useCartState() {
  const ready = useHydrated();
  const [quantities, setQuantities] = useState(readBag);
  const [notice, setNotice] = useState<{ name: string; sequence: number } | null>(null);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 2500);
    return () => clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(quantities));
    } catch {
      // Keep the in-memory bag usable when storage is blocked.
    }
  }, [quantities]);

  function changeQuantity(id: string, delta: number) {
    if (demoOutOfStock.has(id)) return false;
    setQuantities((current) => ({
      ...current,
      [id]: Math.max(1, (current[id] ?? 0) + delta),
    }));
    return true;
  }

  function quickAdd(id: string) {
    const product = catalog.find((item) => String(item.id) === id);
    if (!product || !changeQuantity(id, 1)) return;
    setNotice((previous) => ({
      name: product.name,
      sequence: (previous?.sequence ?? 0) + 1,
    }));
  }

  function remove(id: string) {
    setQuantities((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  }

  const items = catalog.flatMap((product) => {
    const quantity = ready ? quantities[product.id] : 0;
    return quantity ? [{ product, quantity }] : [];
  });

  return {
    ready,
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    changeQuantity,
    quickAdd,
    notice,
    remove,
  };
}

const CartContext = createContext<ReturnType<typeof useCartState> | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const cart = useCartState();
  return (
    <CartContext.Provider value={cart}>
      {children}
      <div
        role="status"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-5 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-[60] flex justify-center"
      >
        {cart.notice && (
          <p key={cart.notice.sequence} className="flex items-center gap-3 bg-[#171714] px-6 py-4 text-sm text-[#f1eee7] shadow-lg">
            <Check aria-hidden className="shrink-0 text-[#e0c49d]" size={17} />
            {cart.notice.name} added to bag
          </p>
        )}
      </div>
    </CartContext.Provider>
  );
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("CartProvider is required");
  return cart;
}

export function QuantitySelector({ quantity, onChange, compact = false }: {
  quantity: number;
  onChange: (delta: number) => void;
  compact?: boolean;
}) {
  const button = `${compact ? "size-8" : "size-12"} grid place-items-center transition enabled:hover:bg-[#171714] enabled:hover:text-white disabled:opacity-30`;
  return (
    <div className="flex items-center border border-black/15">
      <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1}
        onClick={() => onChange(-1)} className={button}>
        <Minus size={15} />
      </button>
      <output className="min-w-8 text-center text-sm tabular-nums">{quantity}</output>
      <button type="button" aria-label="Increase quantity" onClick={() => onChange(1)} className={button}>
        <Plus size={15} />
      </button>
    </div>
  );
}

export function PurchaseControls({ id }: { id: string }) {
  const { changeQuantity } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(0);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(0), 1800);
    return () => clearTimeout(timer);
  }, [added]);

  if (demoOutOfStock.has(id)) {
    return (
      <button type="button" disabled className="mt-8 min-h-14 w-full bg-black/10 text-[11px] font-medium uppercase tracking-[0.18em] text-black/55">
        Out of stock
      </button>
    );
  }

  return (
    <div className="mt-8 border-t border-black/15 pt-5">
      <div className="mb-6 flex items-center justify-between text-sm">
        Quantity
        <QuantitySelector quantity={quantity} onChange={(delta) => {
          setQuantity((value) => Math.max(1, value + delta));
          setAdded(0);
        }} />
      </div>
      <button
        type="button"
        onClick={() => {
          changeQuantity(id, quantity);
          setAdded((value) => value + 1);
        }}
        className="flex min-h-14 w-full items-center justify-center gap-2 bg-[#171714] py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-black/80 active:opacity-80"
      >
        {added > 0 && <Check size={16} aria-hidden />}
        <span aria-live="polite">{added ? "Added to Bag" : "Add to Bag"}</span>
      </button>
    </div>
  );
}

"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
  Search,
  ShoppingBag,
  X,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function Header() {
  const pathname = usePathname();

  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const isHome = pathname === "/";

  return (
    <>
      <header
        className={`absolute left-0 top-0 z-50 w-full ${
          isHome
            ? "text-white"
            : "border-b border-black/10 text-[#171714]"
        }`}
      >
        <div className="mx-auto flex h-[96px] max-w-[1800px] items-center justify-between px-6 md:px-10 lg:px-14">
          <a
            href="/"
            className="font-unbounded text-[16px] font-semibold uppercase tracking-[-0.03em]"
          >
            Blackwood
          </a>

          <nav className="hidden items-center gap-10 lg:flex">
            <a
              href="/#collection"
              className={`text-[12px] transition ${
                isHome
                  ? "text-white/70 hover:text-white"
                  : "text-black/55 hover:text-black"
              }`}
            >
              Collection
            </a>

            <a
              href="/products"
              className={`text-[12px] transition ${
                isHome
                  ? "text-white/70 hover:text-white"
                  : "text-black/55 hover:text-black"
              }`}
            >
              Products
            </a>

            <a
              href="/#about"
              className={`text-[12px] transition ${
                isHome
                  ? "text-white/70 hover:text-white"
                  : "text-black/55 hover:text-black"
              }`}
            >
              About
            </a>
          </nav>

          <div className="flex items-center gap-5">
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="transition-opacity hover:opacity-50"
            >
              <Search size={19} strokeWidth={1.5} />
            </button>

            <button
              type="button"
              aria-label="Shopping bag"
              onClick={() => setCartOpen(true)}
              className="relative transition-opacity hover:opacity-50"
            >
              <ShoppingBag size={19} strokeWidth={1.5} />

              <span
                className={`absolute -right-2.5 -top-2.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full px-1 text-[9px] font-semibold ${
                  isHome
                    ? "bg-[#e0c49d] text-[#171714]"
                    : "bg-[#171714] text-white"
                }`}
              >
                2
              </span>
            </button>

            <button
              type="button"
              aria-label="Open menu"
              className="lg:hidden"
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#f1eee7] px-6 py-8 text-[#171714] md:px-10 lg:px-14"
            >
              <div className="mx-auto max-w-[1500px]">
                <div className="mb-12 flex items-center justify-between">
                  <span className="font-unbounded text-[14px] font-semibold uppercase">
                    Search
                  </span>

                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 transition hover:bg-black hover:text-white"
                  >
                    <X size={20} strokeWidth={1.5} />
                  </button>
                </div>

                <div className="flex items-center border-b border-black/20">
                  <Search
                    size={26}
                    strokeWidth={1.3}
                    className="mr-5 shrink-0"
                  />

                  <input
                    autoFocus
                    type="text"
                    placeholder="Search furniture..."
                    className="w-full bg-transparent py-5 text-[28px] outline-none placeholder:text-black/25 md:text-[42px]"
                  />
                </div>

                <p className="mt-5 text-[11px] uppercase tracking-[0.18em] text-black/40">
                  Try: Chair, Table, Lamp, Sofa
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 z-[110] bg-black/50 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed right-0 top-0 z-[120] flex h-full w-full max-w-[480px] flex-col bg-[#f1eee7] text-[#171714]"
            >
              <div className="flex items-center justify-between border-b border-black/10 px-7 py-7">
                <div>
                  <h2 className="font-unbounded text-[15px] font-semibold uppercase">
                    Your Cart
                  </h2>

                  <p className="mt-1 text-xs text-black/45">
                    2 items
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 transition hover:bg-black hover:text-white"
                >
                  <X size={19} strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-7 py-7">
                <CartItem
                  image="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=500&q=85"
                  title="Oak Lounge Chair"
                  material="Natural / Oak"
                  price="$320"
                />

                <CartItem
                  image="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=500&q=85"
                  title="Studio Lamp"
                  material="Black / Metal"
                  price="$180"
                />
              </div>

              <div className="border-t border-black/10 px-7 py-7">
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-sm text-black/55">
                    Subtotal
                  </span>

                  <span className="font-unbounded text-[18px] font-semibold">
                    $500
                  </span>
                </div>

                <button
                  type="button"
                  className="w-full bg-[#171714] py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-black/80"
                >
                  Checkout
                </button>

                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="mt-4 w-full text-center text-[11px] uppercase tracking-[0.15em] text-black/45 transition hover:text-black"
                >
                  Continue shopping
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function CartItem({
  image,
  title,
  material,
  price,
}: {
  image: string;
  title: string;
  material: string;
  price: string;
}) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="flex gap-5 border-b border-black/10 py-6 first:pt-0">
      <div className="h-[120px] w-[110px] shrink-0 overflow-hidden bg-[#e5e1d8]">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-5">
          <div>
            <h3 className="text-sm font-medium">
              {title}
            </h3>

            <p className="mt-2 text-xs text-black/40">
              {material}
            </p>
          </div>

          <button
            type="button"
            className="text-black/35 transition hover:text-black"
          >
            <Trash2 size={16} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex items-end justify-between gap-5">
          <div className="flex items-center border border-black/10">
            <button
              type="button"
              onClick={() =>
                setQuantity((prev) => Math.max(1, prev - 1))
              }
              className="flex h-8 w-8 items-center justify-center transition hover:bg-black hover:text-white"
            >
              <Minus size={13} />
            </button>

            <span className="flex h-8 min-w-8 items-center justify-center text-xs">
              {quantity}
            </span>

            <button
              type="button"
              onClick={() =>
                setQuantity((prev) => prev + 1)
              }
              className="flex h-8 w-8 items-center justify-center transition hover:bg-black hover:text-white"
            >
              <Plus size={13} />
            </button>
          </div>

          <span className="text-sm font-semibold">
            {price}
          </span>
        </div>
      </div>
    </div>
  );
}
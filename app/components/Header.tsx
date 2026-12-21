"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  ArrowUpRight,
  Menu,
  Search,
  ShoppingBag,
  X,
  Trash2,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { QuantitySelector, useCart } from "./Cart";
import { products } from "../products/products";

export default function Header() {
  const { items, count, subtotal } = useCart();
  const pathname = usePathname();

  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const [compact, setCompact] = useState(false);
  const transparent = pathname === "/" && !compact;

  useEffect(() => {
    const updateHeader = () => setCompact(window.scrollY > 8);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ease-out motion-reduce:transition-none ${
          transparent
            ? "border-transparent bg-transparent text-white"
            : "border-black/10 bg-[#f1eee7] text-[#171714]"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1800px] items-center justify-between px-6 transition-[height] duration-300 ease-out motion-reduce:transition-none md:px-10 lg:px-14 ${
            compact ? "h-[var(--header-compact-height)]" : "h-24"
          }`}
        >
          <Link
            href="/"
            className="font-unbounded text-[16px] font-semibold uppercase tracking-[-0.03em]"
          >
            Blackwood
          </Link>

          <nav className="hidden items-center gap-10 lg:flex">
            <Link
              href="/#collection"
              className={`text-[12px] transition-colors duration-300 ease-out motion-reduce:transition-none ${
                transparent
                  ? "text-white/70 hover:text-white"
                  : "text-black/70 hover:text-black"
              }`}
            >
              Collection
            </Link>

            <Link
              href="/products"
              className={`text-[12px] transition-colors duration-300 ease-out motion-reduce:transition-none ${
                transparent
                  ? "text-white/70 hover:text-white"
                  : "text-black/70 hover:text-black"
              }`}
            >
              Products
            </Link>

            <a
              href="/about"
              className={`text-[12px] transition-colors duration-300 ease-out motion-reduce:transition-none ${
                transparent
                  ? "text-white/70 hover:text-white"
                  : "text-black/70 hover:text-black"
              }`}
            >
              About
            </a>
          </nav>

          <div className="flex items-center gap-5">
            <button
              type="button"
              aria-label="Search"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
              className="transition-opacity hover:opacity-50"
            >
              <Search size={19} strokeWidth={1.5} />
            </button>

            <button
              type="button"
              aria-label="Shopping bag"
              onClick={() => {
                setMenuOpen(false);
                setCartOpen(true);
              }}
              className="relative transition-opacity hover:opacity-50"
            >
              <ShoppingBag size={19} strokeWidth={1.5} />

              <span
                className={`absolute -right-2.5 -top-2.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full px-1 text-[9px] font-semibold transition-colors duration-300 motion-reduce:transition-none ${
                  transparent
                    ? "bg-[#e0c49d] text-[#171714]"
                    : "bg-[#171714] text-white"
                }`}
              >
                {count}
              </span>
            </button>

            <button
              type="button"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(true)}
              className="-mx-[11px] grid size-11 place-items-center lg:hidden"
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && <MobileMenu onClose={closeMenu} />}
        </AnimatePresence>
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
              className="max-h-dvh overflow-y-auto overscroll-contain bg-[#f1eee7] px-6 py-8 text-[#171714] md:px-10 lg:px-14"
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

                <ProductSearch />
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
                    {count} {count === 1 ? "item" : "items"}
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
                {items.length === 0 && (
                  <p className="text-sm text-black/55">Your bag is empty.</p>
                )}
                {items.map(({ product, quantity }) => (
                  <CartItem
                    key={product.id}
                    id={String(product.id)}
                    image={product.image}
                    title={product.name}
                    material={"material" in product ? product.material : product.category}
                    price={product.price * quantity}
                    quantity={quantity}
                  />
                ))}
              </div>

              {items.length === 0 ? (
                <div className="border-t border-black/10 px-7 py-7">
                  <Link
                    href="/products"
                    onClick={() => setCartOpen(false)}
                    className="block w-full bg-[#171714] py-4 text-center text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-black/80"
                  >
                    Continue Shopping
                  </Link>
                </div>
              ) : (
                <div className="border-t border-black/10 px-7 py-7">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-sm text-black/55">
                      Subtotal
                    </span>

                    <span className="font-unbounded text-[18px] font-semibold">
                      ${subtotal}
                    </span>
                  </div>

                  <Link
                    href="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="block w-full bg-[#171714] py-4 text-center text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-black/80"
                  >
                    Checkout
                  </Link>

                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    className="mt-4 w-full text-center text-[11px] uppercase tracking-[0.15em] text-black/45 transition hover:text-black"
                  >
                    Continue shopping
                  </button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function ProductSearch() {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const matches = term
    ? products.filter(
        ({ name, category }) =>
          name.toLowerCase().includes(term) || category.toLowerCase().includes(term),
      )
    : [];

  return (
    <>
      <div className="flex items-center border-b border-black/20">
        <Search size={26} strokeWidth={1.3} className="mr-5 shrink-0" />
        <input
          autoFocus
          type="text"
          aria-label="Search by product name or category"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search furniture..."
          className="min-w-0 w-full bg-transparent py-5 text-[28px] outline-none placeholder:text-black/25 md:text-[42px]"
        />
      </div>

      <p role="status" className="mt-5 text-[11px] uppercase tracking-[0.18em] text-black/55">
        {!term
          ? "Try: Chair, Table, Lamp, Sofa"
          : matches.length
            ? `${matches.length} ${matches.length === 1 ? "product" : "products"}`
            : "No matches. Try another name or category."}
      </p>

      {matches.length > 0 && (
        <ul className="mt-4 grid max-h-[50dvh] gap-x-10 overflow-y-auto overscroll-contain md:grid-cols-2">
          {matches.map(({ id, name, category, image, price }) => (
            <li key={id} className="border-t border-black/10">
              <a href={`/products/${id}`} className="flex items-center gap-4 py-4">
                <img src={image} alt="" loading="lazy" className="size-16 shrink-0 bg-[#e5e1d8] object-cover md:size-20" />
                <div>
                  <p className="mb-1 text-[10px] uppercase tracking-[0.16em] text-black/55">{category}</p>
                  <p className="text-sm font-medium md:text-base">{name}</p>
                </div>
                <span className="ml-auto pr-2 text-sm">${price}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const panel = dialog.current!;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    panel.showModal();
    desktop.addEventListener("change", onClose);

    return () => {
      panel.close();
      root.style.overflow = previousOverflow;
      desktop.removeEventListener("change", onClose);
    };
  }, [onClose]);

  return (
    <motion.dialog
      ref={dialog}
      id="mobile-navigation"
      aria-label="Main menu"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      initial={{ x: reduceMotion ? 0 : "100%" }}
      animate={{ x: 0 }}
      exit={{ x: reduceMotion ? 0 : "100%" }}
      transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-[#f1eee7] p-0 text-[#171714] backdrop:bg-black/30 lg:hidden"
    >
      <div className="flex min-h-full flex-col px-6 md:px-10">
        <div className="flex h-24 shrink-0 items-center justify-between">
          <Link
            href="/"
            onClick={onClose}
            className="font-unbounded text-[16px] font-semibold uppercase tracking-[-0.03em]"
          >
            Blackwood
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="-mr-[11px] grid size-11 place-items-center"
          >
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>

        <nav className="my-auto divide-y divide-black/10 py-10">
          {[
            ["Collection", "/#collection"],
            ["Products", "/products"],
            ["About", "/about"],
          ].map(([label, href], index) => (
            <motion.a
              key={href}
              href={href}
              onClick={onClose}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.15 + index * 0.065 }}
              className="font-unbounded flex items-center justify-between py-5 text-[clamp(1.5rem,8vw,3.5rem)] tracking-[-0.04em] active:text-black/50"
            >
              {label}
              <ArrowUpRight aria-hidden size={24} strokeWidth={1.25} />
            </motion.a>
          ))}
        </nav>

        <div className="flex flex-wrap justify-between gap-6 border-t border-black/15 pt-6 pb-[max(2rem,env(safe-area-inset-bottom))] text-sm">
          <div>
            <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-black/55">Contact</p>
            <a className="flex min-h-11 items-center" href="mailto:hello@blackwood.com" onClick={onClose}>
              hello@blackwood.com
            </a>
            <a className="flex min-h-11 items-center" href="tel:+995555112233" onClick={onClose}>
              +995 555 11 22 33
            </a>
          </div>
          <div>
            <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-black/55">Social</p>
            <p className="leading-[44px]">Instagram</p>
            <p className="leading-[44px]">Pinterest</p>
          </div>
        </div>
      </div>
    </motion.dialog>
  );
}

function CartItem({
  id,
  quantity,
  image,
  title,
  material,
  price,
}: {
  id: string;
  quantity: number;
  image: string;
  title: string;
  material: string;
  price: number;
}) {
  const { changeQuantity, remove } = useCart();

  return (
    <div className="flex gap-5 border-b border-black/10 py-6 first:pt-0">
      <div className="h-[120px] w-[110px] shrink-0 overflow-hidden bg-[#e5e1d8]">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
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
            aria-label={`Remove ${title}`}
            onClick={() => remove(id)}
            className="-m-3 grid size-10 shrink-0 place-items-center text-black/35 transition hover:text-black"
          >
            <Trash2 size={16} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-2">
          <QuantitySelector
            compact
            quantity={quantity}
            onChange={(delta) => changeQuantity(id, delta)}
          />

          <span className="text-sm font-semibold">
            ${price}
          </span>
        </div>
      </div>
    </div>
  );
}

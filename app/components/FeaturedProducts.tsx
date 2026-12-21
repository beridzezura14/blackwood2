"use client";

import Link from "next/link";
import { useCart } from "./Cart";
import { ArrowUpRight, Plus } from "lucide-react";
import { motion } from "framer-motion";

import { featuredProducts as products } from "../products/featured";

export default function FeaturedProducts() {
  const { quickAdd } = useCart();

  return (
    <section
      id="products"
      className="bg-[#171714] px-6 py-24 text-white md:px-10 lg:px-14 lg:py-32"
    >
      <div className="mx-auto max-w-[1800px]">

        {/* HEADER */}
        <div className="mb-14 flex flex-col gap-8 border-b border-white/15 pb-9 md:flex-row md:items-end md:justify-between">

          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-white/40">
              02 / Selected pieces
            </p>

            <h2 className="font-unbounded text-[38px] font-medium uppercase leading-[0.95] tracking-[-0.055em] md:text-[58px] lg:text-[72px]">
              Objects worth
              <br />
              living with.
            </h2>
          </div>

          <Link
            href="/products"
            className="group flex w-fit items-center gap-4 text-[10px] uppercase tracking-[0.18em] text-white/60 transition hover:text-white"
          >
            View all products

            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* PRODUCTS */}
        <div className="grid gap-x-4 gap-y-12 md:grid-cols-2 lg:grid-cols-3">

          {products.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
              }}
              className="group relative"
            >

              {/* IMAGE */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e5dc]">

                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />

                {/* Product number */}
                <span className="absolute left-5 top-5 text-[9px] uppercase tracking-[0.2em] text-black/50">
                  0{index + 1}
                </span>

                {/* ADD BUTTON */}
                <button
                  type="button"
                  onClick={() => quickAdd(String(product.id))}
                  aria-label={`Add ${product.name} to cart`}
                  className="
                    absolute z-20
                    bottom-5
                    right-5
                    flex
                    h-12
                    w-12
                    translate-y-3
                    items-center
                    justify-center
                    rounded-full
                    bg-[#171714]
                    text-white
                    opacity-0
                    transition-all
                    duration-300
                    group-hover:translate-y-0
                    group-hover:opacity-100
                  "
                >
                  <Plus size={18} strokeWidth={1.5} />
                </button>

              </div>

              {/* INFO */}
              <div className="flex items-start justify-between gap-5 pt-5">

                <div>
                  <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-white/35">
                    {product.category}
                  </p>

                  <h3 className="font-unbounded text-[14px] font-medium uppercase tracking-[-0.035em]">
                    <a href={`/products/${product.id}`} className="after:absolute after:inset-0 after:z-10">
                      {product.name}
                    </a>
                  </h3>
                </div>

                <span className="text-[13px] text-white/65">
                  ${product.price}
                </span>

              </div>

            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}
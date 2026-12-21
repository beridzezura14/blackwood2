"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  const reduced = useReducedMotion();

  return (
    <main className="bg-[#f1eee7] text-[#171714]">
      <div className="mx-auto grid min-h-[100svh] max-w-[1440px] items-center gap-10 px-6 pt-32 pb-14 md:grid-cols-2 md:gap-12 md:px-10 md:pt-36 md:pb-16 lg:gap-20 lg:px-14">
        <motion.div
          initial={{ y: reduced ? 0 : 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="mb-6 text-[11px] font-medium tracking-[0.2em] text-black/60">
            404 / PAGE NOT FOUND
          </p>
          <h1 className="font-unbounded text-[min(14vw,6rem)] font-medium leading-[0.96] tracking-[-0.065em] md:text-[min(6.6vw,6rem)]">
            OUT OF <br />PLACE.
          </h1>
          <p className="mt-6 max-w-sm text-base leading-[1.7] text-black/70">
            We couldn’t find this page. Head home or browse the collection
            to find a piece for your space.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/"
              className="bg-[#171714] px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-black/80"
            >
              Back to Home
            </Link>
            <Link
              href="/products"
              className="group flex min-h-11 items-center gap-4 border-b border-black/40 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors hover:border-black"
            >
              Explore Collection
              <ArrowUpRight
                aria-hidden
                size={17}
                className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </motion.div>
        <div className="aspect-[3/2] max-h-[640px] w-full overflow-hidden md:aspect-[4/5]">
          <motion.img
            src="/images/hero.jpg"
            alt="Upholstered lounge chair beside a small table against dark panelling"
            className="h-full w-full object-cover object-right"
            initial={{ scale: reduced ? 1 : 1.035 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />
        </div>
      </div>
    </main>
  );
}

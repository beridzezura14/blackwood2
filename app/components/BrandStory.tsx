"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function BrandStory() {
  return (
    <section
      id="about"
      className="bg-[#f1eee7] px-6 py-24 md:px-10 lg:px-14 lg:py-32"
    >
      <div className="mx-auto max-w-[1800px]">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
          
          {/* LEFT */}
          <div className="lg:pb-6">
            <p className="mb-6 text-[10px] uppercase tracking-[0.25em] text-black/40">
              03 / Our approach
            </p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="font-unbounded max-w-[620px] text-[36px] font-medium uppercase leading-[0.95] tracking-[-0.055em] md:text-[52px] lg:text-[62px]"
            >
              Crafted to
              <br />
              last longer.
            </motion.h2>

            <p className="mt-8 max-w-[440px] text-[13px] leading-[1.9] text-black/50">
              We believe good furniture should feel considered, useful and
              enduring. Every piece is shaped around honest materials,
              proportion and everyday living.
            </p>

            <a
              href="/about"
              className="group mt-8 flex w-fit items-center gap-4 border-b border-black/25 pb-2 text-[10px] uppercase tracking-[0.18em] transition hover:border-black"
            >
              Discover our story

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8 }}
            className="relative min-h-[520px] overflow-hidden lg:min-h-[720px]"
          >
            <img
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85"
              alt="Blackwood interior"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/10" />

            <div className="absolute bottom-6 left-6 text-white md:bottom-8 md:left-8">
              <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-white/60">
                Materials / Form / Function
              </p>

              <p className="font-unbounded max-w-[380px] text-[18px] font-medium uppercase leading-[1.1] tracking-[-0.04em] md:text-[24px]">
                Designed with purpose.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

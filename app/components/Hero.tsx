"use client";

import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#1b1b18]">
      
      {/* Background image */}
<img
  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=90"
  alt="Blackwood modern furniture interior"
  className="absolute inset-0 h-full w-full object-cover"
/>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-black/5" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1700px] items-end px-6 pb-10 pt-32 md:px-10 md:pb-14 lg:px-14 lg:pb-16">
        
        <div className="grid w-full items-end gap-12 lg:grid-cols-[1.5fr_0.5fr]">
          
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-5 flex items-center gap-4"
            >
              <span className="h-px w-9 bg-white/60" />

              <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-white/75">
                Collection 2026
              </p>
            </motion.div>

            <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.9,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
            }}
            className="
                font-unbounded
                max-w-[1300px]
                text-[49px]
                font-medium
                uppercase
                leading-[0.94]
                tracking-[-0.065em]
                text-white
                sm:text-[65px]
                md:text-[82px]
                lg:text-[105px]
                xl:text-[125px]
            "
            >
            MADE FOR
            <br />
            <span className="">
                REAL SPACES.
            </span>
            </motion.h1>    
          </div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.35,
            }}
            className="flex flex-col items-start lg:items-end"
          >
            <p className="max-w-[330px] text-[13px] leading-[1.8] text-white/70 lg:text-right">
              Thoughtfully designed furniture made from honest materials.
              Created to bring warmth, character and timeless simplicity
              into your home.
            </p>

            <a
              href="#collection"
              className="group mt-8 flex items-center gap-5 border-b border-white/40 pb-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:border-white"
            >
              Explore collection

              <ArrowDownRight
                size={17}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
              />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom number */}
      {/* <div className="absolute bottom-10 left-6 z-20 hidden items-center gap-3 text-white/60 md:flex md:left-10 lg:left-14">
        <span className="text-[10px] tracking-[0.2em]">
          01
        </span>

        <span className="h-px w-10 bg-white/40" />

        <span className="text-[10px] tracking-[0.2em]">
          04
        </span>
      </div> */}
    </section>
  );
}
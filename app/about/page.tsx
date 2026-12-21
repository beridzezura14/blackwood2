"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { featuredProducts } from "../products/featured";

const label = "text-[11px] font-medium uppercase tracking-[0.2em]";
const title = "font-unbounded text-[min(8.4vw,3.5rem)] font-medium uppercase leading-[1.02] tracking-[-0.055em] md:text-[min(3.85vw,3.5rem)]";
const copy = "mt-5 max-w-[44ch] text-base leading-[1.7] text-black/70 lg:text-lg";
const frame = "mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14";

const spread = "grid items-center gap-7 py-14 md:grid-cols-2 md:gap-[6vw] md:py-16 lg:gap-20 lg:py-20";
const photograph = "aspect-[4/3] w-full max-h-[440px] object-cover md:aspect-square lg:aspect-[4/3]";

export default function AboutPage() {
  const reduced = useReducedMotion();
  const reveal = {
    initial: { y: reduced ? 0 : 16 },
    whileInView: { y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: reduced ? 0 : 0.7 },
  };

  return (
    <main className="bg-[#f1eee7] text-[#171714]">
      <div className={frame}>
        <section className="pt-32 md:pt-36 lg:pt-40">
          <p className={label}>Blackwood / Our story</p>
          <div className="mt-5 mb-8 grid items-end gap-6 md:mb-10 md:grid-cols-[1.35fr_1fr] md:gap-10 lg:gap-16">
            <h1 className="font-unbounded text-[min(13vw,5.5rem)] font-medium uppercase leading-[0.94] tracking-[-0.065em] md:text-[min(7.7vw,7rem)]">
              Room for<br />living.
            </h1>
            <p className="max-w-[46ch] text-base leading-[1.65] text-black/70 md:justify-self-end lg:text-lg">
              Blackwood began with a question. What makes a chair the one
              everyone reaches for? Our collection follows that small act of
              choosing, from the first coffee of the day to the last guest
              lingering at the table.
            </p>
          </div>
          <Image
            src="/images/hero.jpg"
            width={1920}
            height={700}
            sizes="(min-width: 1440px) 1328px, 100vw"
            loading="eager"
            alt="Two upholstered lounge chairs facing a pair of small tables against a dark panelled wall"
            className="aspect-[2.15/1] max-h-[410px] w-full object-cover sm:aspect-[2.75/1] lg:aspect-[3.2/1]"
          />
        </section>

        <motion.section {...reveal} className={spread}>
          <div>
            <p className={`${label} mb-5 text-black/60`}>01 / Design philosophy</p>
            <h2 className={title}>The space<br />between.</h2>
            <p className={copy}>
              A table needs room for a chair to slide back. A lamp needs to
              light a page without getting in the way of a conversation.
              These small relationships guide the proportions of each piece.
            </p>
          </div>
          <img
            src={featuredProducts[2].image}
            alt={featuredProducts[2].name}
            loading="lazy"
            className={photograph}
          />
        </motion.section>

        <motion.section {...reveal} className={`${spread} border-t border-black/15`}>
          <img
            src={featuredProducts[0].image}
            alt={featuredProducts[0].name}
            loading="lazy"
            className={`${photograph} order-last md:order-first`}
          />
          <div>
            <p className={`${label} mb-5 text-black/60`}>02 / Materials &amp; craftsmanship</p>
            <h2 className={title}>Where hands<br />come to rest.</h2>
            <p className={copy}>
              We look for the warmth of oak, the depth of walnut and the
              texture of woven cloth. Craft shows up where you touch a piece,
              in the curve of an armrest or the softened edge of a table.
            </p>
          </div>
        </motion.section>
      </div>

      <section className={frame}>
        <motion.div {...reveal} className="grid items-center gap-6 border-t border-black/15 py-14 md:grid-cols-[1.35fr_1fr] md:gap-10 md:py-16 lg:gap-16 lg:py-20">
          <div>
            <p className={`${label} mb-5 text-black/60`}>03 / Longevity</p>
            <h2 className="font-unbounded text-[min(7.4vw,3.75rem)] font-medium uppercase leading-none tracking-[-0.06em] md:text-[min(4.15vw,3.75rem)]">A place in the<br />next home, too.</h2>
          </div>
          <div>
            <p className="max-w-[46ch] text-base leading-[1.7] text-black/70 lg:text-lg">
              A dining table becomes a desk. A bedside lamp moves to the
              hallway. For us, lasting design means standing up to daily use
              and finding a place in a room that keeps changing.
            </p>
            <Link href="/products" className="group mt-6 flex min-h-11 w-fit items-center gap-5 border-b border-black/40 text-[12px] font-medium uppercase tracking-[0.18em] transition hover:border-black">
              Explore Collection
              <ArrowUpRight aria-hidden size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}

"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const collections = [
  {
    title: "Lounge",
    count: "18 pieces",
    image:
      "https://images.squarespace-cdn.com/content/v1/673812df3f6775765b8dd679/1749197740734-3YD6BKL1HUQ7ZJVKR4ZT/costa-mesa-facility-16.JPG",
    className: "lg:col-span-7 lg:row-span-2",
  },
  {
    title: "Chairs",
    count: "24 pieces",
    image:
      "https://www.tolomeiesantoni.it/_img/servizi/RIMA%20%282%29.jpg",
    className: "lg:col-span-5",
  },
  {
    title: "Lighting",
    count: "12 pieces",
    image:
      "https://images.unsplash.com/photo-1551298213-de5c034f5d50?auto=format&fit=crop&w=1400&q=85",
    className: "lg:col-span-5",
  },
];

export default function Collections() {
  return (
    <section
      id="collection"
      className="bg-[#f1eee7] px-6 py-24 md:px-10 lg:px-14 lg:py-32"
    >
      <div className="mx-auto max-w-[1800px]">
        {/* Heading */}
        <div className="mb-12 flex flex-col gap-8 border-b border-black/15 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.25em] text-black/45">
              01 / Collections
            </p>

            <h2 className="font-unbounded max-w-[850px] text-[36px] font-medium uppercase leading-[0.95] tracking-[-0.055em] md:text-[54px] lg:text-[68px]">
              Designed around
              <br />
              the way you live.
            </h2>
          </div>

          <p className="max-w-[330px] text-[13px] leading-[1.8] text-black/50">
            Explore considered furniture collections built around comfort,
            material and everyday use.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
          {collections.map((item, index) => (
            <motion.a
              key={item.title}
              href="#products"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative min-h-[360px] overflow-hidden bg-[#d9d5cc] ${item.className}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8">
                <div>
                  <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/55">
                    {item.count}
                  </p>

                  <h3 className="font-unbounded text-[24px] font-medium uppercase tracking-[-0.045em] text-white md:text-[30px]">
                    {item.title}
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 group-hover:bg-white group-hover:text-black">
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
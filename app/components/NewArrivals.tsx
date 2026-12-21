"use client";

import { useCart } from "./Cart";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";

const products = [
  {
    id: 1,
    name: "Linea Side Chair",
    category: "Seating",
    price: 280,
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    name: "Mono Coffee Table",
    category: "Tables",
    price: 460,
    image:
      "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    name: "Arc Lounge",
    category: "Seating",
    price: 690,
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    name: "Stem Table Lamp",
    category: "Lighting",
    price: 210,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 5,
    name: "Frame Armchair",
    category: "Seating",
    price: 530,
    image:
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=900&q=85",
  },
];

export default function NewArrivals() {
  const { quickAdd } = useCart();

  return (
    <section className="overflow-hidden bg-[#171714] py-24 text-white lg:py-32">
      <div className="mx-auto max-w-[1800px] px-6 md:px-10 lg:px-14">

        {/* HEADER */}
        <div className="mb-12 flex items-end justify-between border-b border-white/15 pb-8">
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-white/40">
              04 / New arrivals
            </p>

            <h2 className="font-unbounded text-[38px] font-medium uppercase leading-[0.95] tracking-[-0.055em] text-white md:text-[58px] lg:text-[70px]">
              Newly
              <br />
              <span className="text-white/45">
                considered.
              </span>
            </h2>
          </div>

          {/* NAVIGATION */}
          <div className="hidden items-center gap-2 md:flex">
            <button
              className="new-prev flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition duration-300 hover:bg-white hover:text-black"
              aria-label="Previous"
            >
              <ArrowLeft size={17} strokeWidth={1.5} />
            </button>

            <button
              className="new-next flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition duration-300 hover:bg-white hover:text-black"
              aria-label="Next"
            >
              <ArrowRight size={17} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* SWIPER */}
        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: ".new-prev",
            nextEl: ".new-next",
          }}
          spaceBetween={16}
          slidesPerView={1.15}
          grabCursor
          breakpoints={{
            640: {
              slidesPerView: 1.7,
            },
            768: {
              slidesPerView: 2.2,
            },
            1024: {
              slidesPerView: 3.1,
            },
            1280: {
              slidesPerView: 4,
            },
          }}
          className="!overflow-visible"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <article className="group relative">

                {/* IMAGE */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#262622]">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />

                  {/* subtle overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-black/5 transition duration-500 group-hover:bg-transparent" />

                  {/* ADD TO CART */}
                  <button
                    type="button"
                    onClick={() => quickAdd(String(product.id))}
                    className="
                      absolute z-20 bottom-5 right-5
                      flex h-12 w-12
                      translate-y-3
                      items-center justify-center
                      rounded-full
                      bg-white
                      text-black
                      opacity-0
                      transition-all
                      duration-300
                      group-hover:translate-y-0
                      group-hover:opacity-100
                    "
                    aria-label={`Add ${product.name} to cart`}
                  >
                    <Plus size={18} strokeWidth={1.5} />
                  </button>
                </div>

                {/* INFO */}
                <div className="flex items-start justify-between gap-4 border-t border-white/10 pt-5">
                  <div>
                    <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-white/35">
                      {product.category}
                    </p>

                    <h3 className="font-unbounded text-[13px] font-medium uppercase tracking-[-0.035em] text-white">
                      <a href={`/products/${product.id}`} className="after:absolute after:inset-0 after:z-10">
                        {product.name}
                      </a>
                    </h3>
                  </div>

                  <span className="text-[13px] text-white/55">
                    ${product.price}
                  </span>
                </div>

              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
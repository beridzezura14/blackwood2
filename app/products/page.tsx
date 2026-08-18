"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Linea Side Chair",
    category: "Seating",
    material: "Oak",
    price: 280,
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    name: "Mono Coffee Table",
    category: "Tables",
    material: "Walnut",
    price: 460,
    image:
      "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    name: "Arc Lounge",
    category: "Seating",
    material: "Fabric",
    price: 690,
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    name: "Stem Table Lamp",
    category: "Lighting",
    material: "Metal",
    price: 210,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 5,
    name: "Frame Armchair",
    category: "Seating",
    material: "Oak",
    price: 530,
    image:
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 6,
    name: "Forma Dining Table",
    category: "Tables",
    material: "Oak",
    price: 880,
    image:
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 7,
    name: "Noma Lounge Chair",
    category: "Seating",
    material: "Leather",
    price: 760,
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 8,
    name: "Kora Dining Chair",
    category: "Seating",
    material: "Walnut",
    price: 320,
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 9,
    name: "Terra Side Table",
    category: "Tables",
    material: "Oak",
    price: 350,
    image:
      "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 10,
    name: "Aero Floor Lamp",
    category: "Lighting",
    material: "Metal",
    price: 430,
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 11,
    name: "Halo Pendant",
    category: "Lighting",
    material: "Glass",
    price: 290,
    image:
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 12,
    name: "Axis Console",
    category: "Tables",
    material: "Walnut",
    price: 640,
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 13,
    name: "Riva Sofa",
    category: "Seating",
    material: "Fabric",
    price: 980,
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 14,
    name: "Noir Cabinet",
    category: "Storage",
    material: "Walnut",
    price: 850,
    image:
      "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 15,
    name: "Mori Sideboard",
    category: "Storage",
    material: "Oak",
    price: 790,
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 16,
    name: "Curve Stool",
    category: "Seating",
    material: "Oak",
    price: 240,
    image:
      "https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 17,
    name: "Orb Table Lamp",
    category: "Lighting",
    material: "Glass",
    price: 260,
    image:
      "https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 18,
    name: "Slate Coffee Table",
    category: "Tables",
    material: "Stone",
    price: 720,
    image:
      "https://images.unsplash.com/photo-1565791380713-1756b9a05343?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 19,
    name: "Nest Bookshelf",
    category: "Storage",
    material: "Oak",
    price: 610,
    image:
      "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 20,
    name: "Forma Bench",
    category: "Seating",
    material: "Fabric",
    price: 480,
    image:
      "https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&w=900&q=85",
  },
];

const categories = ["All", "Seating", "Tables", "Lighting"];
const materials = ["All", "Oak", "Walnut", "Fabric", "Metal"];

export default function ProductsPage() {
  const [category, setCategory] = useState("All");
  const [material, setMaterial] = useState("All");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(1000);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const categoryMatch =
        category === "All" || product.category === category;

      const materialMatch =
        material === "All" || product.material === material;

      const priceMatch = product.price <= maxPrice;

      return categoryMatch && materialMatch && priceMatch;
    });

    if (sort === "price-low") {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    if (sort === "name") {
      result = [...result].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    return result;
  }, [category, material, sort, maxPrice]);

  return (
    <main className="min-h-screen bg-[#f1eee7] text-[#171714]">
      <section className="px-6 pb-24 pt-36 md:px-10 lg:px-14 lg:pb-32 lg:pt-44">
        <div className="mx-auto max-w-[1800px]">
          
          {/* HEADER */}
          <div className="border-b border-black/15 pb-10">
            <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-black/40">
              Shop / Collection
            </p>

            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <h1 className="font-unbounded text-[48px] font-medium uppercase leading-[0.9] tracking-[-0.055em] md:text-[72px] lg:text-[96px]">
                All
                <br />
                products.
              </h1>

              <p className="max-w-[380px] text-[13px] leading-[1.8] text-black/50">
                Explore furniture designed around material, proportion and
                everyday living.
              </p>
            </div>
          </div>

          {/* FILTERS */}
          <div className="grid gap-8 border-b border-black/15 py-8 lg:grid-cols-[1fr_1fr_1fr_0.8fr]">
            
            {/* CATEGORY */}
            <FilterGroup title="Category">
              <div className="flex flex-wrap gap-2">
                {categories.map((item) => (
                  <button
                    key={item}
                    onClick={() => setCategory(item)}
                    className={`border px-4 py-2 text-[10px] uppercase tracking-[0.15em] transition ${
                      category === item
                        ? "border-black bg-black text-white"
                        : "border-black/15 hover:border-black"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </FilterGroup>

            {/* MATERIAL */}
            <FilterGroup title="Material">
              <select
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                className="w-full border-b border-black/20 bg-transparent pb-3 text-[13px] outline-none"
              >
                {materials.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </FilterGroup>

            {/* PRICE */}
            <FilterGroup title={`Price up to $${maxPrice}`}>
              <input
                type="range"
                min="200"
                max="1000"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-black"
              />
            </FilterGroup>

            {/* SORT */}
            <FilterGroup title="Sort by">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full border-b border-black/20 bg-transparent pb-3 text-[13px] outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to high</option>
                <option value="price-high">Price: High to low</option>
                <option value="name">Name</option>
              </select>
            </FilterGroup>
          </div>

          {/* RESULT COUNT */}
          <div className="flex items-center justify-between py-7">
            <p className="text-[11px] uppercase tracking-[0.18em] text-black/40">
              {filteredProducts.length} products
            </p>

            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-black/40">
              <SlidersHorizontal size={14} />
              Filters
            </div>
          </div>

          {/* PRODUCTS */}
          <div className="grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <article key={product.id} className="group">
                <a href={`/products/${product.id}`}>
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#dedad1]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                    />

                    <div className="absolute left-4 top-4 bg-[#f1eee7] px-3 py-2 text-[9px] uppercase tracking-[0.15em]">
                      {product.category}
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-4 border-t border-black/10 pt-4">
                    <div>
                      <p className="mb-2 text-[9px] uppercase tracking-[0.18em] text-black/35">
                        {product.material}
                      </p>

                      <h2 className="font-unbounded text-[12px] font-medium uppercase tracking-[-0.03em]">
                        {product.name}
                      </h2>
                    </div>

                    <span className="text-[13px] text-black/55">
                      ${product.price}
                    </span>
                  </div>
                </a>
              </article>
            ))}
          </div>

          {/* EMPTY STATE */}
          {filteredProducts.length === 0 && (
            <div className="py-24 text-center">
              <p className="font-unbounded text-[24px] uppercase">
                No products found.
              </p>

              <button
                onClick={() => {
                  setCategory("All");
                  setMaterial("All");
                  setMaxPrice(1000);
                }}
                className="mt-6 border-b border-black text-[10px] uppercase tracking-[0.18em]"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-4 text-[9px] uppercase tracking-[0.2em] text-black/35">
        {title}
      </p>

      {children}
    </div>
  );
}
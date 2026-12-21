"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { useHydrated } from "../components/useHydrated";
import Dropdown from "./Dropdown";
import { products } from "./products";

const categories = ["All", ...new Set(products.map((product) => product.category))];
const materials = ["All", ...new Set(products.map((product) => product.material))];
const materialOptions = materials.map((value) => ({ value, label: value }));
const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to high" },
  { value: "price-high", label: "Price: High to low" },
  { value: "name", label: "Name" },
];
const prices = products.map((product) => product.price);
const minimumPrice = Math.min(...prices);
const maximumPrice = Math.max(...prices);

export default function ProductsPage() {
  const hydrated = useHydrated();
  const [selectedCategory, setCategory] = useState(() => {
    if (typeof window === "undefined") return "All";
    const requested = new URLSearchParams(window.location.search).get("category");
    return requested && categories.includes(requested) ? requested : "All";
  });
  const category = hydrated ? selectedCategory : "All";
  const [material, setMaterial] = useState("All");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(maximumPrice);
  const [filtersOpen, setFiltersOpen] = useState(true);
  const canReset =
    category !== "All" || material !== "All" || maxPrice !== maximumPrice || sort !== "featured";

  function resetFilters() {
    setCategory("All");
    setMaterial("All");
    setMaxPrice(maximumPrice);
    setSort("featured");
    const url = new URL(window.location.href);
    if (url.searchParams.has("category")) {
      url.searchParams.delete("category");
      window.history.replaceState(window.history.state, "", url);
    }
  }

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
          <div
            id="catalog-filters"
            hidden={!filtersOpen}
            className="grid gap-8 border-b border-black/15 py-8 lg:grid-cols-[1fr_1fr_1fr_0.8fr]"
          >
            
            {/* CATEGORY */}
            <FilterGroup title="Category">
              <div className="flex flex-wrap gap-2">
                {categories.map((item) => (
                  <button
                    key={item}
                    aria-pressed={category === item}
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
              <Dropdown
                label="Material"
                options={materialOptions}
                value={material}
                onChange={setMaterial}
              />
            </FilterGroup>

            {/* PRICE */}
            <FilterGroup title={`Price up to $${maxPrice}`}>
              <input
                type="range"
                aria-label="Price up to"
                min={minimumPrice}
                max={maximumPrice}
                step={1}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-black"
              />
            </FilterGroup>

            {/* SORT */}
            <FilterGroup title="Sort by">
              <Dropdown
                label="Sort by"
                options={sortOptions}
                value={sort}
                onChange={setSort}
              />
            </FilterGroup>
          </div>

          {/* RESULT COUNT */}
          <div className="flex items-center justify-between py-7">
            <p role="status" className="text-[11px] uppercase tracking-[0.18em] text-black/40">
              {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
            </p>

            <div className="flex items-center gap-4">
              {canReset && filteredProducts.length > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="border-b border-black text-[10px] uppercase tracking-[0.18em]"
                >
                  Reset filters
                </button>
              )}
              <button
                type="button"
                aria-controls="catalog-filters"
                aria-expanded={filtersOpen}
                onClick={() => setFiltersOpen((open) => !open)}
                className="flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-black/40"
              >
                <SlidersHorizontal size={14} />
                Filters
              </button>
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
                onClick={resetFilters}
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

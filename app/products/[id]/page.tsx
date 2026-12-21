import Link from "next/link";
import { PurchaseControls } from "../../components/Cart";
import { notFound } from "next/navigation";
import { ArrowLeft, Plus } from "lucide-react";
import { demoDetails, demoCare } from "../demoDetails";
import { products, demoOutOfStock } from "../products";
import { featuredProducts } from "../featured";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product =
    products.find((item) => String(item.id) === id) ??
    featuredProducts.find((item) => item.id === id);

  if (!product) notFound();

  const details = demoDetails[id];
  const catalogMaterial = "material" in product ? String(product.material) : null;
  const material = catalogMaterial ?? details?.material;
  const available = !demoOutOfStock.has(id);

  return (
    <main className="min-h-screen bg-[#f1eee7] px-6 pt-32 pb-24 text-[#171714] md:px-10 lg:px-14 lg:pt-40">
      <div className="mx-auto max-w-[1500px]">
        <Link
          href="/products"
          className="mb-8 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] transition hover:opacity-50"
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
          All products
        </Link>
        <article className="grid items-start gap-10 md:grid-cols-2 lg:gap-24">
          <img
            src={product.image}
            alt={product.name}
            className="md:sticky md:top-10 aspect-[4/5] max-h-[75vh] w-full bg-[#e9e5dc] object-cover"
          />
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-black/55">
              {product.category}
            </p>
            <h1 className="font-unbounded text-3xl leading-tight tracking-[-0.04em] lg:text-5xl">
              {product.name}
            </h1>
            <p className="mt-6 text-xl">{`$${product.price}`}</p>
            <div className="mt-6 text-sm leading-6 text-black/70">
              <p className="mb-2 text-[10px] uppercase tracking-[0.18em]">Demo description</p>
              <p>{details?.description}</p>
            </div>

            <dl className="mt-7 space-y-3 border-t border-black/15 pt-5 text-sm">
              {[
                ["Material", catalogMaterial ?? `${material} (demo)`],
                ["Color (demo)", details?.color],
                ["Availability (demo)", available ? "In stock" : "Out of stock"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt className="text-black/60">{label}</dt>
                  <dd className="text-right">{value}</dd>
                </div>
              ))}
            </dl>
            <PurchaseControls key={id} id={id} />

            <div className="mt-8 divide-y divide-black/15 border-y border-black/15">
              {[
                {
                  title: "Dimensions (demo)",
                  content: (
                    <dl className="grid grid-cols-3 gap-3">
                      {["Width", "Height", "Depth"].map((label, index) => (
                        <div key={label}>
                          <dt className="text-xs text-black/55">{label}</dt>
                          <dd className="mt-1">{details?.dimensions[index]} cm</dd>
                        </div>
                      ))}
                    </dl>
                  ),
                },
                {
                  title: "Care instructions (demo)",
                  content: <p>{material && demoCare[material]} Check the product label before cleaning.</p>,
                },
                {
                  title: "Delivery & returns",
                  content: (
                    <p>
                      Email{" "}
                      <a className="underline underline-offset-4" href={`mailto:hello@blackwood.com?subject=${encodeURIComponent(product.name)}`}>
                        hello@blackwood.com
                      </a>{" "}
                      to confirm delivery costs, timing and return eligibility before ordering.
                    </p>
                  ),
                },
              ].map(({ title, content }) => (
                <details key={title} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-sm font-medium [&::-webkit-details-marker]:hidden">
                    {title}
                    <Plus aria-hidden size={17} strokeWidth={1.5} className="transition-transform group-open:rotate-45" />
                  </summary>
                  <div className="pb-6 text-sm leading-6 text-black/70">{content}</div>
                </details>
              ))}
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}

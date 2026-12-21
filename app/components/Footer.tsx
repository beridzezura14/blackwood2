"use client";

import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#11110f] px-6 pb-8 pt-20 text-white md:px-10 lg:px-14 lg:pt-24">
      <div className="mx-auto max-w-[1800px]">
        
        {/* TOP */}
        <div className="grid gap-14 border-b border-white/10 pb-16 lg:grid-cols-[1.2fr_0.8fr]">
          
          {/* LEFT */}
          <div>
            <p className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/35">
              Stay in the loop
            </p>

            <h2 className="font-unbounded max-w-[850px] text-[36px] font-medium uppercase leading-[0.95] tracking-[-0.055em] md:text-[54px] lg:text-[68px]">
              New pieces.
              <br />
              New stories.
            </h2>

            <div className="mt-10 max-w-[620px] border-b border-white/25">
              <div className="flex items-center">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-transparent py-4 text-[15px] outline-none placeholder:text-white/25"
                />

                <button
                  type="button"
                  aria-label="Subscribe"
                  className="group flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 transition hover:bg-white hover:text-black"
                >
                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT LINKS */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <FooterColumn
              title="Shop"
              links={["Seating", "Tables", "Lighting", "Objects"]}
            />

            <FooterColumn
              title="Company"
              links={["About", "Journal", "Contact", "Shipping"]}
            />

            <FooterColumn
              title="Social"
              links={["Instagram", "Pinterest", "Facebook", "LinkedIn"]}
            />
          </div>
        </div>

        {/* HUGE BRAND */}
        <div className="overflow-hidden border-b border-white/10 py-12 md:py-16">
          <h2 className="font-unbounded whitespace-nowrap text-center text-[10vw] font-semibold uppercase leading-[0.8] tracking-[-0.085em] text-white">
            Blackwood
          </h2>
        </div>

        {/* BOTTOM */}
        <div className="flex flex-col gap-5 pt-7 text-[10px] uppercase tracking-[0.15em] text-white/35 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Blackwood. All rights reserved.</p>

          <div className="flex flex-wrap gap-5">
            <a className="transition hover:text-white">
              Privacy
            </a>

            <a className="transition hover:text-white">
              Terms
            </a>

            <a className="transition hover:text-white">
              Cookies
            </a>
          </div>

          <a
            href="#top"
            className="transition hover:text-white"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

const footerLinks: Partial<Record<string, string>> = {
  Seating: "/products?category=Seating",
  Tables: "/products?category=Tables",
  Lighting: "/products?category=Lighting",
  About: "/about",
  Contact: "/#contact",
};

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: string[];
}) {
  return (
    <div>
      <p className="mb-5 text-[9px] uppercase tracking-[0.2em] text-white/30">
        {title}
      </p>

      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link}>
            <a
              href={footerLinks[link]}
              className="text-[13px] text-white/65 transition hover:text-white"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
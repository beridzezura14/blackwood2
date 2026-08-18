// app/components/Contact.tsx

"use client";

import { ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#f1eee7] px-6 py-24 text-[#171714] md:px-10 lg:px-14 lg:py-32"
    >
      <div className="mx-auto max-w-[1800px]">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          {/* LEFT */}
          <div>
            <p className="mb-6 text-[10px] uppercase tracking-[0.25em] text-black/40">
              05 / Contact
            </p>

            <h2 className="font-unbounded text-[42px] font-medium uppercase leading-[0.92] tracking-[-0.055em] md:text-[64px] lg:text-[82px]">
              Let&apos;s
              <br />
              talk.
            </h2>

            <p className="mt-8 max-w-[430px] text-[13px] leading-[1.9] text-black/50">
              Questions about a product, material or delivery? Send us a message
              and we&apos;ll get back to you.
            </p>

            <div className="mt-12 space-y-8 border-t border-black/15 pt-8">
              <div>
                <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-black/35">
                  Email
                </p>

                <a
                  href="mailto:hello@blackwood.com"
                  className="text-[15px] transition hover:opacity-50"
                >
                  hello@blackwood.com
                </a>
              </div>

              <div>
                <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-black/35">
                  Phone
                </p>

                <a
                  href="tel:+995555112233"
                  className="text-[15px] transition hover:opacity-50"
                >
                  +995 555 11 22 33
                </a>
              </div>

              <div>
                <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-black/35">
                  Social
                </p>

                <div className="flex gap-5 text-[13px]">
                  <a href="#" className="transition hover:opacity-50">
                    Instagram
                  </a>

                  <a href="#" className="transition hover:opacity-50">
                    Pinterest
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* FORM */}
          <form className="flex flex-col">
            <div className="grid gap-x-8 md:grid-cols-2">
              <Field label="Name" type="text" placeholder="Your name" />
              <Field label="Email" type="email" placeholder="you@email.com" />
            </div>

            <Field
              label="Subject"
              type="text"
              placeholder="What can we help with?"
            />

            <div className="border-b border-black/20 py-7">
              <label className="mb-4 block text-[9px] uppercase tracking-[0.2em] text-black/40">
                Message
              </label>

              <textarea
                rows={5}
                placeholder="Tell us about your request..."
                className="w-full resize-none bg-transparent text-[18px] outline-none placeholder:text-black/20"
              />
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="submit"
                className="group flex items-center gap-5 bg-[#171714] px-7 py-4 text-[10px] uppercase tracking-[0.18em] text-white transition hover:bg-black/80"
              >
                Send inquiry

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  type,
  placeholder,
}: {
  label: string;
  type: string;
  placeholder: string;
}) {
  return (
    <div className="border-b border-black/20 py-7">
      <label className="mb-4 block text-[9px] uppercase tracking-[0.2em] text-black/40">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-transparent text-[18px] outline-none placeholder:text-black/20"
      />
    </div>
  );
}
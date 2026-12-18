"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import {
  BUSINESS_INFO,
  CONFIRMED_SERVICES,
  type ServiceItem,
} from "@/data/business";

const CATEGORIES: Array<"All" | ServiceItem["category"]> = [
  "All",
  "Cutting & Removal",
  "Care & Protection",
  "Site Preparation",
];

export function ServicesSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filteredServices =
    selectedCategory === "All"
      ? CONFIRMED_SERVICES
      : CONFIRMED_SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#315C3B]">
                What We Do
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#14251B] sm:text-4xl lg:text-[42px]">
                Tree Cutting, Removal &amp; Property Care Services in Hyderabad
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#202522]/80">
                Comprehensive solutions tailored to Hyderabad&apos;s residential
                homes, apartment societies, commercial campuses, and construction
                sites.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter services by category"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
                      active
                        ? "bg-[#14251B] text-white shadow-sm"
                        : "bg-[#F5F3EC] text-[#202522] hover:bg-[#14251B]/10"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Service Cards Grid */}
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, index) => (
            <Reveal key={service.slug} delayMs={(index % 3) * 70}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#14251B]/10 bg-[#F5F3EC]/60 transition-all duration-300 hover:-translate-y-1 hover:border-[#315C3B]/35 hover:bg-white hover:shadow-lg">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#14251B]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={
                      service.objectPosition
                        ? { objectPosition: service.objectPosition }
                        : undefined
                    }
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14251B]/55 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 rounded-full bg-[#14251B]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#D9A441] backdrop-blur-sm">
                    {service.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl font-semibold text-[#14251B]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#202522]/80">
                    {service.shortDescription}
                  </p>
                  <div className="mt-6 border-t border-[#14251B]/10 pt-4">
                    <a
                      href={BUSINESS_INFO.whatsappPrefillHref(
                        `Hello Balaji Tree Cutting Services, I would like to book ${service.title} in Hyderabad.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#315C3B] px-5 py-3 text-sm font-bold text-white shadow-xs transition-colors duration-200 hover:bg-[#14251B]"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-[#D9A441]"
                        aria-hidden="true"
                      />
                      <span>Book Now</span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

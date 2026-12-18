import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { SolutionsSection } from "@/components/home/SolutionsSection";
import { BUSINESS_INFO, CONFIRMED_SERVICES } from "@/data/business";

export const metadata: Metadata = {
  title: "Tree Cutting & Removal Services in Hyderabad",
  description:
    "Explore Balaji Tree Cutting Services in Hyderabad: tree cutting, tree removal, trimming & pruning, dangerous & large tree removal, stump removal, land clearing, termite pest control, and tree replantation.",
};

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-[#14251B] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9A441]">
            Our Services • All Hyderabad
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Professional Tree Cutting, Removal &amp; Care Services in Hyderabad
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F5F3EC]/85 sm:text-lg">
            From tight-space residential pruning and dangerous tree dismantling
            to large commercial land clearing, termite protection, and tree
            replantation.
          </p>
        </div>
      </section>

      {/* Detailed Service Breakdown */}
      <section className="bg-[#F5F3EC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
          {CONFIRMED_SERVICES.map((service, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={service.slug}
                id={service.slug}
                className="scroll-mt-28 overflow-hidden rounded-2xl border border-[#14251B]/10 bg-white shadow-xs"
              >
                <div className="grid items-stretch lg:grid-cols-12">
                  <div
                    className={`relative min-h-[260px] lg:col-span-5 ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      style={
                        service.objectPosition
                          ? { objectPosition: service.objectPosition }
                          : undefined
                      }
                      className="object-cover"
                    />
                  </div>

                  <div
                    className={`flex flex-col justify-center p-8 sm:p-10 lg:col-span-7 ${
                      reversed ? "lg:order-1" : ""
                    }`}
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#315C3B]">
                      {service.category}
                    </span>
                    <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14251B]">
                      {service.title}
                    </h2>
                    <div className="mt-3 h-1 w-12 rounded-full bg-[#D9A441]" />

                    <p className="mt-5 text-base leading-relaxed text-[#202522]/85">
                      {service.fullDescription}
                    </p>

                    <div className="mt-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#14251B]/65">
                        Typical Requirements
                      </p>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {service.idealFor.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#315C3B]"
                              aria-hidden="true"
                            />
                            <span className="text-sm text-[#202522]/85">
                              {point}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link
                        href={`/?service=${encodeURIComponent(service.title)}#enquiry`}
                        className="inline-flex items-center gap-2 rounded-md bg-[#14251B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#315C3B]"
                      >
                        <span>Enquire About {service.title}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="inline-flex items-center gap-2 rounded-md border border-[#14251B]/20 px-5 py-3 text-sm font-semibold text-[#14251B] transition-colors hover:border-[#14251B]"
                      >
                        <Phone className="h-4 w-4 text-[#315C3B]" aria-hidden="true" />
                        <span>Call Now</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <SolutionsSection />
      <FinalCtaSection />
    </div>
  );
}

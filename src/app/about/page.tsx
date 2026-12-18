import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { BUSINESS_INFO } from "@/data/business";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Balaji Tree Cutting Services in Hyderabad—our customer-focused approach, safety-conscious tree cutting operations, and residential & commercial support.",
};

const APPROACH_PILLARS = [
  "Careful on-site evaluation of tree height, lean, and surrounding roofs or compound walls",
  "Rope-guided sectional dismantling to minimise impact on tight residential yards",
  "Clear communication with property owners, apartment associations, and site engineers",
  "Clean clearing of felled branches and trunks after cutting work is complete",
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-[#14251B] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9A441]">
            About Balaji Tree Cutting Services
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Dependable Tree Cutting &amp; Removal Specialists Serving Hyderabad
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F5F3EC]/85 sm:text-lg">
            We help residential homeowners, apartment associations, builders,
            and commercial property managers handle tree cutting, pruning,
            removal, and replantation safely across Hyderabad.
          </p>
        </div>
      </section>

      {/* Split Story */}
      <section className="bg-[#F5F3EC] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl shadow-lg">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/editorial/hero-tree-cutting.jpg"
                  alt="Balaji Tree Cutting Services crew working safely on a large tree in Hyderabad"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#315C3B]">
              Our Commitment
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#14251B] sm:text-4xl">
              Care for Trees... Care for Tomorrow...
            </h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-[#D9A441]" />

            <p className="mt-6 text-base leading-relaxed text-[#202522]/85">
              Tree work in a growing city like Hyderabad often happens in tight
              spaces—between compound walls, near balconies, over parked
              vehicles, or alongside active construction sites. That requires a
              calm, methodical crew rather than rushed guesswork.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#202522]/80">
              Whether you need selective pruning to protect your home, safe
              removal of a tall or leaning palm, land clearing for a new
              project, termite pest protection, or tree replantation, Balaji
              Tree Cutting Services brings practical execution and direct
              communication to every site.
            </p>

            <ul className="mt-7 space-y-3">
              {APPROACH_PILLARS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#315C3B]"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-[#202522] sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#14251B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#315C3B]"
              >
                <span>Book Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-md border border-[#14251B]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#14251B] transition-colors hover:border-[#14251B]"
              >
                <Phone className="h-4 w-4 text-[#315C3B]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#D9A441] px-5 py-3.5 text-sm font-semibold text-[#14251B] transition-colors hover:bg-[#C49132]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseSection />
      <FinalCtaSection />
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { BUSINESS_INFO } from "@/data/business";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#14251B] py-20 text-white lg:py-24">
      <div className="absolute inset-0 opacity-20">
        <Image
          src="/images/editorial/hero-tree-cutting.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#14251B] via-[#14251B]/95 to-[#14251B]/85" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9A441]">
            Ready to Discuss Your Site?
          </span>
          <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            Need Professional Tree Cutting Services in Hyderabad?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#F5F3EC]/85 sm:text-lg">
            Get in touch with Balaji Tree Cutting Services and discuss your
            tree-cutting requirements with our team.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="#enquiry"
              className="group inline-flex items-center gap-2.5 rounded-md bg-[#D9A441] px-7 py-4 text-sm font-bold text-[#14251B] shadow-lg transition-colors hover:bg-[#C49132]"
            >
              <span>Book Now</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2.5 rounded-md border border-white/30 bg-white/10 px-6 py-4 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/20"
            >
              <Phone className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
              <span>Call Now: {BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <a
              href={BUSINESS_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-md bg-[#315C3B] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#315C3B]/85"
            >
              <MessageCircle className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

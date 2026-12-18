import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, CONFIRMED_SERVICES } from "@/data/business";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-[#D9A441] bg-[#14251B] text-[#F5F3EC]">
      {/* Exact Uploaded Woodcut Tree-Ring Graphic */}
      <Image
        src="/images/footer-tree-rings.png"
        alt=""
        width={486}
        height={270}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-0 w-[280px] select-none opacity-35 sm:w-[380px] lg:w-[460px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: About & Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-white">
              About Us
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[#F5F3EC]/80 transition-colors hover:text-[#D9A441]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[#F5F3EC]/80 transition-colors hover:text-[#D9A441]"
                >
                  Our Company &amp; Approach
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-[#F5F3EC]/80 transition-colors hover:text-[#D9A441]"
                >
                  Residential &amp; Commercial
                </Link>
              </li>
              <li>
                <Link
                  href="/our-work"
                  className="text-[#F5F3EC]/80 transition-colors hover:text-[#D9A441]"
                >
                  Field Projects Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/#reviews"
                  className="text-[#F5F3EC]/80 transition-colors hover:text-[#D9A441]"
                >
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#F5F3EC]/80 transition-colors hover:text-[#D9A441]"
                >
                  Book Now &amp; Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-white">
              Services
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {CONFIRMED_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-[#F5F3EC]/80 transition-colors hover:text-[#D9A441]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Hyderabad Coverage & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-white">
              Hyderabad Service Area
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-[#F5F3EC]/85">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A441]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-white">{BUSINESS_INFO.location}</p>
                  <p className="mt-0.5 text-xs text-[#F5F3EC]/70">
                    Service Coverage: {BUSINESS_INFO.serviceCoverage}
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#D9A441]"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-white transition-colors hover:text-[#D9A441]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#D9A441]"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#D9A441]"
                >
                  WhatsApp: {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect With Us */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-white">
              Connect With Us
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-[#F5F3EC]/80">
              Need immediate assistance or want to share photos of a tree for
              assessment? Reach our Hyderabad team directly.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                aria-label="Call Balaji Tree Cutting Services"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-white/5 text-white transition-colors hover:border-[#D9A441] hover:text-[#D9A441]"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Balaji Tree Cutting Services on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-white/5 text-white transition-colors hover:border-[#D9A441] hover:text-[#D9A441]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright, Agency Credit & Sitemap Bar */}
        <div className="mt-16 grid items-center gap-4 border-t border-white/10 pt-8 text-xs text-[#F5F3EC]/75 md:grid-cols-3">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              © {new Date().getFullYear()} {BUSINESS_INFO.name} | All Rights
              Reserved
            </span>
            <Link
              href="/sitemap.xml"
              className="text-[#F5F3EC]/80 underline underline-offset-4 transition-colors hover:text-white"
            >
              Sitemap
            </Link>
          </div>

          <div className="md:text-center">
            <span>Design and Developed by </span>
            <a
              href="https://peakoo.agency"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#FF5A1F] hover:decoration-[#FF5A1F]"
            >
              Peakoo Agency
            </a>
          </div>

          <div className="hidden md:block" aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
}

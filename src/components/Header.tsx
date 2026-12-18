"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BUSINESS_INFO } from "@/data/business";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/our-work", label: "Our Work" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const solidHeader = !isHome || scrolled || mobileOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-all duration-300">
      {/* Main sticky navigation bar */}
      <div
        className={`transition-all duration-300 ${
          solidHeader
            ? "border-b border-[#14251B]/10 bg-white/95 text-[#202522] shadow-sm backdrop-blur-md"
            : "bg-gradient-to-b from-[#14251B]/80 via-[#14251B]/45 to-transparent text-white"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
            aria-label="Balaji Tree Cutting Services Home"
          >
            <div className="relative flex h-14 w-16 shrink-0 items-center justify-center rounded-lg bg-[#FFFFFF] p-1 shadow-sm ring-1 ring-[#14251B]/10">
              <Image
                src="/images/balaji-logo.png"
                alt="Balaji Tree Cutting Services Logo"
                width={64}
                height={47}
                className="h-full w-auto object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-serif text-lg font-bold leading-tight tracking-tight sm:text-xl ${
                  solidHeader ? "text-[#14251B]" : "text-white"
                }`}
              >
                Balaji Tree Cutting Services
              </span>
              <span
                className={`text-xs italic tracking-wide ${
                  solidHeader ? "text-[#315C3B]" : "text-[#D9A441]"
                }`}
              >
                Care for trees, care for tomorrow.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-sm font-medium tracking-wide transition-colors ${
                    solidHeader
                      ? active
                        ? "text-[#14251B]"
                        : "text-[#202522]/80 hover:text-[#14251B]"
                      : active
                      ? "text-[#D9A441]"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#D9A441]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href={isHome ? "#enquiry" : "/contact"}
              className="inline-flex items-center justify-center rounded-md bg-[#D9A441] px-6 py-2.5 text-sm font-bold text-[#14251B] shadow-sm transition-all duration-200 hover:bg-[#C49132] hover:shadow"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Controls: Prominent Call Button + Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#D9A441] px-3 py-2 text-xs font-bold text-[#14251B] shadow-sm transition-colors hover:bg-[#C49132]"
              aria-label="Call Balaji Tree Cutting Services"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors ${
                solidHeader
                  ? "text-[#14251B] hover:bg-[#F5F3EC]"
                  : "text-white hover:bg-white/15"
              }`}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`overflow-hidden border-t border-[#14251B]/10 bg-white transition-all duration-300 lg:hidden ${
            mobileOpen ? "max-h-[480px] opacity-100" : "max-h-0 border-t-0 opacity-0"
          }`}
        >
          <div className="space-y-1 px-4 pb-6 pt-3">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block rounded-md px-3 py-2.5 text-base font-medium transition-colors ${
                    active
                      ? "bg-[#F5F3EC] text-[#14251B] font-semibold"
                      : "text-[#202522] hover:bg-[#F5F3EC]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#14251B]/10 pt-3">
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#315C3B] px-4 py-2.5 text-sm font-semibold text-[#315C3B] transition-colors hover:bg-[#315C3B] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <Link
                href={isHome ? "#enquiry" : "/contact"}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-md bg-[#14251B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#315C3B]"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

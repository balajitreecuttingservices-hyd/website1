import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import { MessageCircle, Phone } from "lucide-react";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BUSINESS_INFO, CONFIRMED_SERVICES } from "@/data/business";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://balajitreecutting.in"
  ),
  title: {
    default: "Tree Cutting Services in Hyderabad | Balaji Tree Cutting Services",
    template: "%s | Balaji Tree Cutting Services",
  },
  description:
    "Looking for professional tree cutting and tree removal services in Hyderabad? Contact Balaji Tree Cutting Services at +91 77023 41219 for enquiries.",
  keywords: [
    "Tree Cutting Services in Hyderabad",
    "Tree Removal Services in Hyderabad",
    "Tree Cutters in Hyderabad",
    "Tree Trimming Services Hyderabad",
    "Dangerous Tree Removal Hyderabad",
    "Professional Tree Cutting Services Hyderabad",
    "Residential Tree Cutting Hyderabad",
    "Commercial Tree Cutting Hyderabad",
    "Large Tree Removal Hyderabad",
    "Stump Removal Hyderabad",
    "Land Clearing Hyderabad",
    "Termite Pest Control Hyderabad",
    "Tree Replantation Hyderabad",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS_INFO.name,
    title: "Tree Cutting Services in Hyderabad | Balaji Tree Cutting Services",
    description:
      "Reliable residential and commercial tree cutting, tree removal, pruning, stump removal, land clearing, termite pest control, and tree replantation across Hyderabad.",
    images: [
      {
        url: "/images/editorial/hero-tree-cutting.jpg",
        width: 1408,
        height: 768,
        alt: "Balaji Tree Cutting Services team performing professional tree cutting in Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tree Cutting Services in Hyderabad | Balaji Tree Cutting Services",
    description:
      "Professional tree cutting and removal services across all Hyderabad. Call +91 77023 41219.",
    images: ["/images/editorial/hero-tree-cutting.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS_INFO.name,
    description:
      "Professional residential and commercial tree cutting, tree removal, trimming & pruning, dangerous & large tree removal, stump removal, land clearing, termite pest control, and tree replantation services across Hyderabad, Telangana.",
    telephone: BUSINESS_INFO.phoneDisplay,
    areaServed: {
      "@type": "City",
      name: "Hyderabad",
      containedInPlace: {
        "@type": "State",
        name: "Telangana",
      },
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Tree Cutting & Property Care Services",
      itemListElement: CONFIRMED_SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.shortDescription,
        },
      })),
    },
  };

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F5F3EC] font-sans text-[#202522] antialiased pb-16 md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsAppButton />

        {/* Mobile Sticky Quick-Conversion Bar */}
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-[#14251B]/15 bg-white/95 backdrop-blur-md md:hidden">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="flex items-center justify-center gap-2 bg-[#14251B] py-3.5 text-sm font-semibold text-white transition-colors active:bg-[#315C3B]"
          >
            <Phone className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href={BUSINESS_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#D9A441] py-3.5 text-sm font-semibold text-[#14251B] transition-colors active:bg-[#C49132]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </body>
    </html>
  );
}

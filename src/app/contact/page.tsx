import type { Metadata } from "next";
import { EnquirySection } from "@/components/home/EnquirySection";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Contact Balaji Tree Cutting Services in Hyderabad at +91 77023 41219 via phone, WhatsApp, or our online enquiry form for residential and commercial tree cutting.",
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const defaultService = params?.service ?? "";

  return (
    <div className="pt-20">
      <section className="bg-[#14251B] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9A441]">
            Get in Touch
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Contact Balaji Tree Cutting Services
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F5F3EC]/85 sm:text-lg">
            Serving residential and commercial properties across all Hyderabad.
            Call +91 77023 41219, message us on WhatsApp, or fill out the
            enquiry form below.
          </p>
        </div>
      </section>

      <EnquirySection defaultService={defaultService} />
    </div>
  );
}

import type { Metadata } from "next";
import { PageHeaderBanner } from "@/components/PageHeaderBanner";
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
      <PageHeaderBanner
        eyebrow="Get in Touch"
        title="Contact Balaji Tree Cutting Services"
        description="Serving residential and commercial properties across all Hyderabad. Call +91 77023 41219, message us on WhatsApp, or fill out the enquiry form below."
      />

      <EnquirySection defaultService={defaultService} />
    </div>
  );
}

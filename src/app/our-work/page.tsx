import type { Metadata } from "next";
import { PageHeaderBanner } from "@/components/PageHeaderBanner";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { ProjectsGallerySection } from "@/components/home/ProjectsGallerySection";

export const metadata: Metadata = {
  title: "Our Work & Field Projects in Hyderabad",
  description:
    "View genuine field photographs of Balaji Tree Cutting Services operations across Hyderabad—including crane-assisted palm removals, canopy rigging, and branch clearing.",
};

export default function OurWorkPage() {
  return (
    <div className="pt-20">
      <PageHeaderBanner
        eyebrow="Genuine Field Gallery"
        title="Our Tree Cutting & Removal Work in Hyderabad"
        description="Browse real on-site photographs from Balaji Tree Cutting Services operations. Click any photograph to view full detail."
      />

      <ProjectsGallerySection limit={0} showViewAllLink={false} />
      <FinalCtaSection />
    </div>
  );
}

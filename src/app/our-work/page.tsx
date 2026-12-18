import type { Metadata } from "next";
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
      <section className="bg-[#14251B] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9A441]">
            Genuine Field Gallery
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Our Tree Cutting &amp; Removal Work in Hyderabad
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F5F3EC]/85 sm:text-lg">
            Browse real on-site photographs from Balaji Tree Cutting Services
            operations. Click any photograph to view full detail.
          </p>
        </div>
      </section>

      <ProjectsGallerySection limit={0} showViewAllLink={false} />
      <FinalCtaSection />
    </div>
  );
}

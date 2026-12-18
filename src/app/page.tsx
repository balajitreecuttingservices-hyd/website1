import { BrandPillarsStrip } from "@/components/home/BrandPillarsStrip";
import { EnquirySection } from "@/components/home/EnquirySection";
import { EquipmentSection } from "@/components/home/EquipmentSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { HeroSection } from "@/components/home/HeroSection";
import { IntroSection } from "@/components/home/IntroSection";
import { ProjectsGallerySection } from "@/components/home/ProjectsGallerySection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { SolutionsSection } from "@/components/home/SolutionsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";

interface HomePageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const defaultService = params?.service ?? "";

  return (
    <>
      <HeroSection />
      <BrandPillarsStrip />
      <IntroSection />
      <ServicesSection />
      <SolutionsSection />
      <WhyChooseSection />
      <EquipmentSection />
      <ProjectsGallerySection limit={6} showViewAllLink={true} />
      <TestimonialsSection />
      <FinalCtaSection />
      <EnquirySection defaultService={defaultService} />
    </>
  );
}

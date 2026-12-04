import { HeroSection } from "@/components/home/HeroSection";
import { TrustStats } from "@/components/home/TrustStats";
import { QualitySection } from "@/components/home/QualitySection";
import { CategorySection } from "@/components/home/CategorySection";
import { BestSellersSection } from "@/components/home/BestSellersSection";
import { BrandStorySection } from "@/components/home/BrandStorySection";
import { OccasionSection } from "@/components/home/OccasionSection";
import { DeliverySection } from "@/components/home/DeliverySection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FAQSection } from "@/components/home/FAQSection";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

/** Section order follows the approved Phase 1 design exactly. */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStats />
      <QualitySection />
      <CategorySection />
      <BestSellersSection />
      <BrandStorySection />
      <OccasionSection />
      <DeliverySection />
      <TestimonialsSection />
      <FAQSection />
      <RevealOnScroll />
    </>
  );
}

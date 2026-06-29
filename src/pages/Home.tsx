import { HeroSection } from "../components/sections/HeroSection";
import { CategoriesSection } from "../components/sections/CategoriesSection";
import { WhyTrustSection } from "../components/sections/WhyTrustSection";
import { FeaturedSection } from "../components/sections/FeaturedSection";
import { TestimonialsSection } from "../components/sections/TestimonialsSection";
import { CTASection } from "../components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <WhyTrustSection />
      <FeaturedSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}

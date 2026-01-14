import HeroSection from "@/components/home/HeroSection";
import FeatureGrid from "@/components/home/FeatureGrid";
import HowItWorks from "@/components/home/HowItWorks";
import TestimonialsCarousel from "@/components/home/TestimonialsCarousel";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeatureGrid />
      <HowItWorks />
      <TestimonialsCarousel />
    </>
  );
}

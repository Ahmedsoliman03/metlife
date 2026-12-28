import { HeroSection } from "@/components/HeroSection";
import { NeedMatcher } from "@/components/NeedMatcher";
import { ProductShowcase } from "@/components/ProductShowcase";
import { CoverageSimulator } from "@/components/CoverageSimulator";
import { FundPerformanceSection } from "@/components/FundPerformanceSection";
import { SelfServiceHub } from "@/components/SelfServiceHub";
import { DigitalEcosystem } from "@/components/DigitalEcosystem";
import { LetsConnectSection } from "@/components/LetsConnectSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <NeedMatcher />
      <ProductShowcase />
      <CoverageSimulator />
      <FundPerformanceSection />
      <SelfServiceHub initialTab="providers" />
      <DigitalEcosystem />
      <LetsConnectSection />
    </>
  );
}

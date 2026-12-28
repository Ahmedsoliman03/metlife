import { HeroSection } from "@/components/HeroSection";
import { NeedMatcher } from "@/components/NeedMatcher";
import { ProductShowcase } from "@/components/ProductShowcase";
import { CoverageSimulator } from "@/components/CoverageSimulator";
import { FundPerformanceSection } from "@/components/FundPerformanceSection";
import { SelfServiceHub } from "@/components/SelfServiceHub";
import { DigitalEcosystem } from "@/components/DigitalEcosystem";
import { LetsConnectSection } from "@/components/LetsConnectSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/",
  title: "Insurance & Financial Services for a Secure Future | MetLife Egypt",
  description:
    "Explore MetLife Egypt life insurance, unit-linked savings & investment plans (Indexa, IWB, Super Saver), employee benefits, 3,227+ medical providers, and self-service claims.",
});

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

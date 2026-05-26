import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { GeopoliticsSection } from "@/components/geopolitics-section";
import { EconomySection } from "@/components/economy-section";
import { HumanitarianSection } from "@/components/humanitarian-section";
import { ClimateActionSection } from "@/components/climate-section";
import { RightsSection } from "@/components/rights-section";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <GeopoliticsSection />
        <EconomySection />
        <HumanitarianSection />
        <ClimateActionSection />
        <RightsSection />
      </main>
    </>
  );
}
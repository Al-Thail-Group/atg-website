import {
  Hero,
  StatBar,
  Pillars,
  CircularStrip,
  ImpactEsg,
  MaterialsGrid,
  ProductsProduced,
  PresenceRow,
  SamailFeature,
  WhyAlThail,
} from "@/components/home/sections";
import { CircularEconomySection } from "@/components/circular-economy/CircularEconomySection";
import { CtaBand } from "@/components/cta-band";
import { CTAS } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CircularEconomySection />
      <StatBar />
      <Pillars />
      <CircularStrip />
      <ImpactEsg />
      <MaterialsGrid />
      <ProductsProduced />
      <PresenceRow />
      <SamailFeature />
      <WhyAlThail />
      <CtaBand
        heading="Your scrap has value. Let's turn it into something more."
        ctas={[CTAS.sell, CTAS.buy, CTAS.project]}
      />
    </>
  );
}

import {
  Hero,
  StatBar,
  Pillars,
  CircularStrip,
  MaterialsGrid,
  ProductsProduced,
} from "@/components/home/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatBar />
      <Pillars />
      <CircularStrip />
      <MaterialsGrid />
      <ProductsProduced />
    </>
  );
}

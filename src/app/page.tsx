import { NeuralHeroSection } from "@/components/sections/NeuralHeroSection";
import { CapabilitySandboxSection } from "@/components/sections/CapabilitySandboxSection";
import { ScalingChartsSection } from "@/components/sections/ScalingChartsSection";
import { MonographsAndFellowshipSection } from "@/components/sections/MonographsAndFellowshipSection";

export default function HomePage() {
  return (
    <>
      <NeuralHeroSection />
      <CapabilitySandboxSection />
      <ScalingChartsSection />
      <MonographsAndFellowshipSection />
    </>
  );
}

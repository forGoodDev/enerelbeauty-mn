import { HeroStage3D } from "@/components/HeroStage3D";
import { BrandConstellation } from "@/components/BrandConstellation";
import { RoutineBuilder3D } from "@/components/RoutineBuilder3D";
import { SkinDiagnosticShowcase } from "@/components/SkinDiagnosticShowcase";
import { EditorialSpotlight } from "@/components/EditorialSpotlight";
import { GlowClubSection } from "@/components/GlowClubSection";

export default function HomePage() {
  return (
    <>
      <HeroStage3D />
      <BrandConstellation />
      <SkinDiagnosticShowcase />
      <RoutineBuilder3D />
      <EditorialSpotlight />
      <GlowClubSection />
    </>
  );
}

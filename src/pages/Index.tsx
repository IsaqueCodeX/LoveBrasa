import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ConceptSection from "@/components/ConceptSection";
import HighlightsSection from "@/components/HighlightsSection";
import MenuSection from "@/components/MenuSection";
import VibeSection from "@/components/VibeSection";
import FooterSection from "@/components/FooterSection";
import EmberCursor from "@/components/EmberCursor";

const Index = () => {
  return (
    <main className="bg-background min-h-screen overflow-x-hidden">
      <EmberCursor />
      <Header />
      <HeroSection />
      <ConceptSection />
      <HighlightsSection />
      <MenuSection />
      <VibeSection />
      <FooterSection />
    </main>
  );
};

export default Index;

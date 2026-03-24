import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/ui/HeroSection";
import { TechStack } from "@/components/ui/TechStack";
import { AboutSection } from "@/components/ui/AboutSection";
import { Achievements } from "@/components/ui/Achievements";
import { ArchitectureMarquee } from "@/components/ui/ArchitectureMarquee";
import { PricingSection } from "@/components/ui/PricingSection";
import { CTASection } from "@/components/ui/CTASection";
import { FAQSection } from "@/components/ui/FAQSection";
import { ContactSection } from "@/components/ui/ContactSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <TechStack />
        <AboutSection />
        <Achievements />
        <ArchitectureMarquee />
        <PricingSection />
        <CTASection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

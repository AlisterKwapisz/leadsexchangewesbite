import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TrustStrip from "@/components/TrustStrip";
import ToolsSection from "@/components/ToolsSection";
import Problem from "@/components/Problem";
import OfferCards from "@/components/OfferCards";
import Guarantee from "@/components/Guarantee";
import Results from "@/components/Results";
import SocialProof from "@/components/SocialProof";
import FAQ from "@/components/FAQ";
import Urgency from "@/components/Urgency";
import FinalCTA from "@/components/FinalCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { SectionDivider } from "@/components/ui/section-divider";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <SocialProof />
        <SectionDivider />
        <TrustStrip />
        <SectionDivider />
        <Problem />
        <SectionDivider />
        <OfferCards />
        <SectionDivider />
        <Results />
        <SectionDivider />
        <Guarantee />
        <SectionDivider />
        <FAQ />
        <SectionDivider />
        <Urgency />
        <SectionDivider />
        <FinalCTA />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

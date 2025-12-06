import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import ProcessDiagram from "@/components/ProcessDiagram";
import OfferCards from "@/components/OfferCards";
import SocialProof from "@/components/SocialProof";
import FAQ from "@/components/FAQ";
import Urgency from "@/components/Urgency";
import Footer from "@/components/Footer";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const Index = () => {
  useScrollAnimation();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <TrustStrip />
        <ProcessDiagram />
        <OfferCards />
        <FAQ />
        <Urgency />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

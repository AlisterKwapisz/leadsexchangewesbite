import Header from "@/components/Header";
import Footer from "@/components/Footer";
import About from "@/components/About";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const AboutUs = () => {
  useScrollAnimation();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <About />
      </main>
      <Footer />
    </div>
  );
};

export default AboutUs;


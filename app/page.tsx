import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FeatureSection from "./components/FeatureSection";
import WhyChoose from "./components/WhyChoose";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-black">
      <Navbar />
      <div className="pt-20">
        <HeroSection />
        <FeatureSection />
        <WhyChoose />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}

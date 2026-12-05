import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { PackagesSection } from "@/components/PackagesSection";
import { FeatureWall } from "@/components/FeatureWall";
import { VanityShowcase } from "@/components/VanityShowcase";
import { AboutArtist } from "@/components/AboutArtist";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <BeforeAfterSlider />
        <PortfolioGallery />
        <PackagesSection />
        <FeatureWall />
        <VanityShowcase />
        <AboutArtist />
        <BookingSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

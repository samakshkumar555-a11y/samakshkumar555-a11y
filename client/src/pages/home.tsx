import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProductShowcase from "@/components/ProductShowcase";
import ReviewsSection from "@/components/ReviewsSection";
import ContactSection from "@/components/ContactSection";
import OrderUpdatesSection from "@/components/OrderUpdatesSection";
import Footer from "@/components/Footer";
import { MapPin } from "lucide-react";

function TopBanner() {
  return (
    <div className="bg-primary text-primary-foreground py-2 px-4 text-center animate-pulse" data-testid="banner-location">
      <div className="flex items-center justify-center gap-2 text-sm font-medium">
        <MapPin className="w-4 h-4" />
        <span>Currently available in Jabalpur</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <TopBanner />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductShowcase />
        <ReviewsSection />
        <OrderUpdatesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

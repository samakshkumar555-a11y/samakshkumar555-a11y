import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroBackground from "@assets/Gemini_Generated_Image_qkjjfnqkjjfnqkjj_1764431342734.png";
import logoImage from "@assets/parampara bites_1764431323142.png";

export default function HeroSection() {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
      data-testid="section-hero"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="mb-8">
          <img 
            src={logoImage} 
            alt="Parampara Bites Logo" 
            className="w-48 h-48 md:w-64 md:h-64 mx-auto object-contain drop-shadow-2xl"
            data-testid="img-logo"
          />
        </div>
        
        <h1 
          className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-amber-50 mb-4 tracking-tight"
          data-testid="text-brand-name"
        >
          Parampara Bites
        </h1>
        
        <p 
          className="font-serif text-xl md:text-2xl text-amber-100/90 italic mb-6"
          data-testid="text-tagline"
        >
          Connecting Through Tradition
        </p>
        
        <p className="text-amber-50/80 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Experience the authentic taste of India with our handcrafted traditional sweets, 
          made with love using recipes passed down through generations.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg"
            onClick={scrollToProducts}
            className="bg-amber-600/90 hover:bg-amber-600 text-white border border-amber-500/50 backdrop-blur-sm px-8 py-6 text-lg font-semibold shadow-xl"
            data-testid="button-explore-products"
          >
            Explore Our Sweets
          </Button>
          <Button 
            variant="outline"
            size="lg"
            onClick={scrollToContact}
            className="bg-white/10 hover:bg-white/20 text-amber-50 border border-amber-200/30 backdrop-blur-sm px-8 py-6 text-lg"
            data-testid="button-contact-us"
          >
            Get In Touch
          </Button>
        </div>
      </div>
      
      <button 
        onClick={scrollToProducts}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-amber-100/70 hover:text-amber-100 transition-colors animate-bounce"
        aria-label="Scroll down"
        data-testid="button-scroll-down"
      >
        <ArrowDown className="w-8 h-8" />
      </button>
    </section>
  );
}

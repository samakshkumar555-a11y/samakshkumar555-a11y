import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logoImage from "@assets/parampara bites_1764431323142.png";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-background/95 backdrop-blur-md shadow-md border-b border-border" 
          : "bg-transparent"
      }`}
      data-testid="nav-main"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2"
            data-testid="button-logo"
          >
            <img 
              src={logoImage} 
              alt="Parampara Bites" 
              className="w-10 h-10 md:w-12 md:h-12 object-contain"
            />
            <span className={`font-serif font-semibold text-lg hidden sm:block transition-colors ${
              isScrolled ? "text-foreground" : "text-amber-50"
            }`}>
              Parampara Bites
            </span>
          </button>
          
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection("about")}
              className={`text-sm font-medium transition-colors ${
                isScrolled 
                  ? "text-muted-foreground hover:text-foreground" 
                  : "text-amber-100/80 hover:text-amber-50"
              }`}
              data-testid="nav-about"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection("products")}
              className={`text-sm font-medium transition-colors ${
                isScrolled 
                  ? "text-muted-foreground hover:text-foreground" 
                  : "text-amber-100/80 hover:text-amber-50"
              }`}
              data-testid="nav-products"
            >
              Products
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className={`text-sm font-medium transition-colors ${
                isScrolled 
                  ? "text-muted-foreground hover:text-foreground" 
                  : "text-amber-100/80 hover:text-amber-50"
              }`}
              data-testid="nav-contact"
            >
              Contact
            </button>
            <Button 
              onClick={() => scrollToSection("contact")}
              size="sm"
              className={isScrolled ? "" : "bg-amber-600/90 hover:bg-amber-600 border-amber-500/50"}
              data-testid="nav-order"
            >
              Order Now
            </Button>
          </div>
          
          <Button 
            variant="ghost" 
            size="icon"
            className={`md:hidden ${
              isScrolled ? "" : "text-amber-50 hover:bg-white/10"
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>
      
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <div className="px-6 py-4 space-y-4">
            <button 
              onClick={() => scrollToSection("about")}
              className="block w-full text-left text-foreground py-2"
              data-testid="mobile-nav-about"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection("products")}
              className="block w-full text-left text-foreground py-2"
              data-testid="mobile-nav-products"
            >
              Products
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left text-foreground py-2"
              data-testid="mobile-nav-contact"
            >
              Contact
            </button>
            <Button 
              onClick={() => scrollToSection("contact")}
              className="w-full"
              data-testid="mobile-nav-order"
            >
              Order Now
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}

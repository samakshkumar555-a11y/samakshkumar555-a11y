import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import logoImage from "@assets/parampara bites_1764431323142.png";

export default function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Replace with actual newsletter subscription
    toast({
      title: "Subscribed!",
      description: "You'll now receive updates about our latest sweets and offers.",
    });
    setEmail("");
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="bg-card border-t border-card-border"
      data-testid="section-footer"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={logoImage} 
                alt="Parampara Bites" 
                className="w-12 h-12 object-contain"
              />
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  Parampara Bites
                </h3>
                <p className="text-xs text-muted-foreground italic">
                  Connecting Through Tradition
                </p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Handcrafted authentic Indian sweets made with love, 
              preserving the taste of tradition for generations to come.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <nav className="space-y-3">
              <button 
                onClick={() => scrollToSection("about")}
                className="block text-muted-foreground hover:text-primary transition-colors text-sm"
                data-testid="link-about"
              >
                About Us
              </button>
              <button 
                onClick={() => scrollToSection("products")}
                className="block text-muted-foreground hover:text-primary transition-colors text-sm"
                data-testid="link-products"
              >
                Our Products
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="block text-muted-foreground hover:text-primary transition-colors text-sm"
                data-testid="link-contact"
              >
                Contact Us
              </button>
            </nav>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Stay Updated</h4>
            <p className="text-muted-foreground text-sm mb-4">
              Subscribe for updates on new sweets and special offers.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input 
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1"
                data-testid="input-newsletter"
              />
              <Button type="submit" data-testid="button-subscribe">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              {currentYear} Parampara Bites. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a 
                href="#" 
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
                data-testid="link-privacy"
              >
                Privacy Policy
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
                data-testid="link-terms"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

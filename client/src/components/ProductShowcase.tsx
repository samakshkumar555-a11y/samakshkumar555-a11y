import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";
import classicThekua from "@assets/Gemini_Generated_Image_g1l7fyg1l7fyg1l7_1764478740139.png";
import nuttyThekua from "@assets/Gemini_Generated_Image_ktrmiqktrmiqktrm_1764478751547.png";
import coconutThekua from "@assets/Gemini_Generated_Image_r8g7q5r8g7q5r8g7_1764478760237.png";

interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
  originalPrice: number;
  offerPrice: number;
  ingredients: string[];
  badge?: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Classic Thekua",
    description: "Traditional Bihar-style sweet biscuits with the authentic taste of jaggery and wheat. Crunchy, sweet, and perfect for any occasion.",
    image: classicThekua,
    originalPrice: 299,
    offerPrice: 199,
    ingredients: ["Jaggery", "Wheat Flour", "Refined Oil"],
    badge: "Bestseller"
  },
  {
    id: 2,
    name: "Nutty Thekua",
    description: "Premium Thekua topped with crunchy almonds, cashews, and pistachios. A delightful fusion of tradition and indulgence.",
    image: nuttyThekua,
    originalPrice: 349,
    offerPrice: 249,
    ingredients: ["Jaggery", "Wheat Flour", "Refined Oil", "Almonds", "Cashews", "Pistachios"],
    badge: "Premium"
  },
  {
    id: 3,
    name: "Coconut Thekua",
    description: "Classic Thekua with a tropical twist of desiccated coconut. Light, flaky, and irresistibly delicious.",
    image: coconutThekua,
    originalPrice: 349,
    offerPrice: 249,
    ingredients: ["Jaggery", "Wheat Flour", "Refined Oil", "Desiccated Coconut"],
    badge: "New"
  }
];

export default function ProductShowcase() {
  const handleOrderClick = (product: Product) => {
    window.open("https://docs.google.com/forms/d/e/1FAIpQLSe196qwMESP_4caTukgSvKhwkbZK4CYIQrkqLP2lwDPT04vww/viewform", "_blank");
  };

  return (
    <section 
      id="products" 
      className="py-16 md:py-24 bg-card"
      data-testid="section-products"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <Badge variant="secondary" className="mb-4 text-xs uppercase tracking-wider">
            Our Collection
          </Badge>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            Traditional <span className="text-primary italic">Thekua</span> Varieties
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Discover our handcrafted selection of authentic Thekua, 
            each piece made with love using traditional recipes.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product) => (
            <Card 
              key={product.id}
              className="group overflow-visible border-card-border hover-elevate transition-all duration-300"
              data-testid={`card-product-${product.id}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-muted rounded-t-md">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.badge && (
                  <Badge 
                    className="absolute top-4 left-4 bg-primary text-primary-foreground"
                  >
                    {product.badge}
                  </Badge>
                )}
              </div>
              <CardContent className="p-6">
                <h3 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-2">
                  {product.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {product.description}
                </p>
                
                <div className="mb-4">
                  <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">Ingredients:</p>
                  <div className="flex flex-wrap gap-1">
                    {product.ingredients.map((ingredient, idx) => (
                      <Badge 
                        key={idx} 
                        variant="outline" 
                        className="text-xs font-normal"
                      >
                        {ingredient}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="mb-4">
                  <Badge variant="secondary" className="text-xs">
                    Net Wt: 150g
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-primary">
                      ₹{product.offerPrice}
                    </span>
                    <span className="text-sm text-muted-foreground line-through">
                      ₹{product.originalPrice}
                    </span>
                  </div>
                  <Button 
                    onClick={() => handleOrderClick(product)}
                    className="gap-2"
                    data-testid={`button-order-${product.id}`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Order Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

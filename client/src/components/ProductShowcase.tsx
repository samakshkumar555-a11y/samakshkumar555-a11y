import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import productImage1 from "@assets/Gemini_Generated_Image_pr0pidpr0pidpr0p_1764431332112.png";
import productImage2 from "@assets/parampara bites cover_1764431350261.png";
import logoImage from "@assets/parampara bites_1764431323142.png";

interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
  badge?: string;
}

// TODO: Remove mock data - replace with actual product data from API
const products: Product[] = [
  {
    id: 1,
    name: "Thekua",
    description: "Crunchy and sweet delicacy made with wheat flour, jaggery, and coconut. Infused with cardamom for the perfect traditional taste.",
    image: productImage1,
    badge: "Bestseller"
  },
  {
    id: 2,
    name: "Traditional Thekua",
    description: "Authentic Bihar-style Thekua with beautiful patterns, made fresh with pure ghee and natural ingredients.",
    image: productImage2,
    badge: "Festival Special"
  },
  {
    id: 3,
    name: "Assorted Sweets Box",
    description: "A curated collection of our finest traditional sweets, perfect for gifting or celebrating special occasions.",
    image: logoImage,
    badge: "Gift Pack"
  }
];

export default function ProductShowcase() {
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
            Traditional <span className="text-primary italic">Delicacies</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Discover our handcrafted selection of authentic Indian sweets, 
            each piece made with love and tradition.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product) => (
            <Card 
              key={product.id}
              className="group overflow-hidden border-card-border hover-elevate transition-all duration-300"
              data-testid={`card-product-${product.id}`}
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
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
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {product.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

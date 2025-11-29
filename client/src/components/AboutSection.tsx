import { Badge } from "@/components/ui/badge";
import aboutImage from "@assets/parampara bites cover_1764431350261.png";

export default function AboutSection() {
  return (
    <section 
      id="about" 
      className="py-16 md:py-24 bg-background"
      data-testid="section-about"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <Badge variant="secondary" className="mb-4 text-xs uppercase tracking-wider">
              Our Heritage
            </Badge>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
              A Taste of <span className="text-primary italic">Tradition</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                At Parampara Bites, we believe that every sweet tells a story. Our journey began 
                with a simple mission: to preserve and share the authentic flavors of traditional 
                Indian sweets that have been cherished for generations.
              </p>
              <p>
                Each of our delicacies is handcrafted using time-honored recipes, premium 
                ingredients, and the love that has been passed down through our family. From 
                the golden crunch of Thekua to the rich sweetness of our traditional treats, 
                every bite is a celebration of our cultural heritage.
              </p>
              <p>
                We take pride in using only the finest wheat flour, pure jaggery, aromatic 
                cardamom, and fresh coconut - ingredients that our grandmothers trusted and 
                that continue to define our authentic taste.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-2">
                Handcrafted with Love
              </Badge>
              <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-2">
                Traditional Recipes
              </Badge>
              <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-2">
                Pure Ingredients
              </Badge>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 relative">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img 
                src={aboutImage} 
                alt="Parampara Bites traditional packaging with Thekua" 
                className="w-full h-auto object-cover"
                data-testid="img-about"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

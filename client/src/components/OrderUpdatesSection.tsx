import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, ArrowRight } from "lucide-react";

export default function OrderUpdatesSection() {
  const googleFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSe196qwMESP_4caTukgSvKhwkbZK4CYIQrkqLP2lwDPT04vww/viewform";

  const handleFormOpen = () => {
    window.open(googleFormUrl, "_blank");
  };

  return (
    <section 
      id="order-updates" 
      className="py-16 md:py-24 bg-accent/5"
      data-testid="section-order-updates"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 text-xs uppercase tracking-wider">
            Stay Updated
          </Badge>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            Order <span className="text-primary italic">Updates</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Subscribe to get real-time notifications about your order status, delivery updates, and special offers
          </p>
        </div>

        <div className="flex justify-center">
          <Card className="border-card-border max-w-md w-full">
            <CardContent className="p-8">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Bell className="w-8 h-8 text-primary" />
                </div>
              </div>

              <h3 className="text-xl font-semibold text-foreground text-center mb-3">
                Never Miss an Update
              </h3>

              <p className="text-muted-foreground text-center text-sm mb-8">
                Fill out our quick form to receive notifications about your order status, new products, and exclusive offers straight to your inbox.
              </p>

              <div className="space-y-3 mb-8 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-foreground">Order status updates</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-foreground">Delivery notifications</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-foreground">Exclusive offers & discounts</span>
                </div>
              </div>

              <Button 
                onClick={handleFormOpen}
                size="lg"
                className="w-full"
                data-testid="button-order-updates-form"
              >
                Subscribe Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-4">
                Your information is secure and will only be used for order updates
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

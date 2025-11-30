import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { ShoppingBag, Copy, Check, ArrowRight, ArrowLeft } from "lucide-react";
import classicThekua from "@assets/Gemini_Generated_Image_g1l7fyg1l7fyg1l7_1764478740139.png";
import nuttyThekua from "@assets/Gemini_Generated_Image_ktrmiqktrmiqktrm_1764478751547.png";
import coconutThekua from "@assets/Gemini_Generated_Image_r8g7q5r8g7q5r8g7_1764478760237.png";
import paymentQRCode from "@assets/payment qr code_1764479968108.jpg";

const UPI_ID = "samakshkumar555@oksbi";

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
  const { toast } = useToast();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isOrderDialogOpen, setIsOrderDialogOpen] = useState(false);
  const [orderStep, setOrderStep] = useState<"details" | "payment">("details");
  const [copied, setCopied] = useState(false);
  const [orderForm, setOrderForm] = useState({
    name: "",
    phone: "",
    address: "",
    quantity: "1"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOrderClick = (product: Product) => {
    setSelectedProduct(product);
    setOrderStep("details");
    setIsOrderDialogOpen(true);
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderStep("payment");
  };

  const handleCopyUPI = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      toast({
        title: "UPI ID Copied!",
        description: "Paste it in your UPI app to make payment.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Please copy the UPI ID manually.",
        variant: "destructive"
      });
    }
  };

  const handleConfirmPayment = async () => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: orderForm.name,
          phone: orderForm.phone,
          address: orderForm.address,
          quantity: orderForm.quantity,
          productName: selectedProduct?.name,
          totalAmount: totalAmount
        })
      });

      if (!response.ok) throw new Error("Failed to place order");

      toast({
        title: "Order Placed Successfully!",
        description: `Your order for ${selectedProduct?.name} has been received. SMS notification sent to seller and you.`,
      });
      
      setOrderForm({ name: "", phone: "", address: "", quantity: "1" });
      setIsOrderDialogOpen(false);
      setOrderStep("details");
    } catch (error) {
      toast({
        title: "Order Error",
        description: "Failed to place order. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setOrderForm(prev => ({ ...prev, [name]: value }));
  };

  const handleDialogClose = (open: boolean) => {
    if (!open) {
      setOrderStep("details");
    }
    setIsOrderDialogOpen(open);
  };

  const totalAmount = (selectedProduct?.offerPrice || 0) * parseInt(orderForm.quantity || "1");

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

      <Dialog open={isOrderDialogOpen} onOpenChange={handleDialogClose}>
        <DialogContent className="sm:max-w-md">
          {orderStep === "details" ? (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif text-xl">
                  Order {selectedProduct?.name}
                </DialogTitle>
                <DialogDescription>
                  Fill in your details to proceed with payment.
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleProceedToPayment} className="space-y-4 mt-4">
                <div className="flex items-center gap-4 p-3 bg-muted rounded-md">
                  <img 
                    src={selectedProduct?.image} 
                    alt={selectedProduct?.name}
                    className="w-16 h-16 object-cover rounded-md"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{selectedProduct?.name}</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-primary font-bold">₹{selectedProduct?.offerPrice}</span>
                      <span className="text-xs text-muted-foreground line-through">₹{selectedProduct?.originalPrice}</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="order-name">Full Name</Label>
                  <Input 
                    id="order-name"
                    name="name"
                    placeholder="Your name"
                    value={orderForm.name}
                    onChange={handleFormChange}
                    required
                    data-testid="input-order-name"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="order-phone">Phone Number</Label>
                  <Input 
                    id="order-phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={orderForm.phone}
                    onChange={handleFormChange}
                    required
                    data-testid="input-order-phone"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="order-quantity">Quantity</Label>
                  <Input 
                    id="order-quantity"
                    name="quantity"
                    type="number"
                    min="1"
                    value={orderForm.quantity}
                    onChange={handleFormChange}
                    required
                    data-testid="input-order-quantity"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="order-address">Delivery Address</Label>
                  <Textarea 
                    id="order-address"
                    name="address"
                    placeholder="Your complete delivery address"
                    value={orderForm.address}
                    onChange={handleFormChange}
                    required
                    className="resize-none"
                    rows={3}
                    data-testid="input-order-address"
                  />
                </div>
                
                <div className="flex justify-between items-center pt-2">
                  <p className="text-sm text-muted-foreground">
                    Total: <span className="font-bold text-foreground">₹{totalAmount}</span>
                  </p>
                  <Button 
                    type="submit"
                    className="gap-2"
                    data-testid="button-proceed-payment"
                  >
                    Proceed to Pay
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </form>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif text-xl">
                  Complete Payment
                </DialogTitle>
                <DialogDescription>
                  Pay via UPI to confirm your order.
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4 mt-4">
                <div className="flex items-center gap-4 p-3 bg-muted rounded-md">
                  <img 
                    src={selectedProduct?.image} 
                    alt={selectedProduct?.name}
                    className="w-16 h-16 object-cover rounded-md"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{selectedProduct?.name}</p>
                    <p className="text-sm text-muted-foreground">Qty: {orderForm.quantity}</p>
                  </div>
                </div>

                <div className="p-4 border border-primary/30 bg-primary/5 rounded-md space-y-3">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-1">Amount to Pay</p>
                    <p className="text-3xl font-bold text-primary">₹{totalAmount}</p>
                  </div>
                  
                  <div className="border-t border-primary/20 pt-3">
                    <p className="text-sm text-muted-foreground mb-2 text-center">Scan QR to Pay</p>
                    <div className="flex justify-center mb-3">
                      <img 
                        src={paymentQRCode} 
                        alt="Payment QR Code"
                        className="w-40 h-40 rounded-md border bg-white p-1"
                        data-testid="img-payment-qr"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground text-center mb-2">Or pay using UPI ID</p>
                    <div className="flex items-center justify-between gap-2 bg-background p-3 rounded-md border">
                      <code className="text-sm font-medium text-foreground" data-testid="text-upi-id">
                        {UPI_ID}
                      </code>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={handleCopyUPI}
                        className="gap-1"
                        data-testid="button-copy-upi"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3 h-3" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            Copy
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/50 p-3 rounded-md">
                  <p className="text-xs text-muted-foreground text-center">
                    Scan the QR code or copy the UPI ID to pay using any UPI app (GPay, PhonePe, Paytm). 
                    Click "I've Paid" after completing payment.
                  </p>
                </div>

                <div className="flex gap-3 pt-2">
                  <Button 
                    variant="outline"
                    onClick={() => setOrderStep("details")}
                    className="gap-2"
                    data-testid="button-back"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </Button>
                  <Button 
                    onClick={handleConfirmPayment}
                    disabled={isSubmitting}
                    className="flex-1"
                    data-testid="button-confirm-payment"
                  >
                    {isSubmitting ? "Confirming..." : "I've Paid"}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

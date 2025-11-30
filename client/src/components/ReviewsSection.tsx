import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { Star, Quote, Send } from "lucide-react";

interface Review {
  id: number;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
}

const initialReviews: Review[] = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Jabalpur",
    rating: 5,
    comment: "The Classic Thekua reminded me of my grandmother's recipe! Perfectly crispy and not too sweet. Will definitely order again for Chhath Puja.",
    date: "2 weeks ago"
  },
  {
    id: 2,
    name: "Rajesh Verma",
    location: "Bilhari",
    rating: 5,
    comment: "Ordered the Nutty Thekua for a family gathering. Everyone loved it! The quality of ingredients is evident in every bite. Highly recommended!",
    date: "1 week ago"
  },
  {
    id: 3,
    name: "Anita Patel",
    location: "Jabalpur",
    rating: 5,
    comment: "Best Thekua I've had outside of Bihar! The Coconut variant is my new favorite. Fresh, authentic, and delivered on time.",
    date: "3 days ago"
  },
  {
    id: 4,
    name: "Vikram Singh",
    location: "Katni",
    rating: 5,
    comment: "Finally found authentic Thekua in Madhya Pradesh! The taste is exactly like homemade. Samaksh ji is very responsive and helpful.",
    date: "1 week ago"
  },
  {
    id: 5,
    name: "Meera Gupta",
    location: "Jabalpur",
    rating: 5,
    comment: "Ordered for Diwali celebrations. The packaging was beautiful and the Thekua was fresh. My kids couldn't stop eating them!",
    date: "5 days ago"
  },
  {
    id: 6,
    name: "Suresh Kumar",
    location: "Mandla",
    rating: 5,
    comment: "Excellent quality and taste! The jaggery flavor is just perfect. Will be a regular customer from now on.",
    date: "4 days ago"
  }
];

export default function ReviewsSection() {
  const { toast } = useToast();
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    name: "",
    location: "",
    rating: 5,
    comment: ""
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setReviewForm(prev => ({ ...prev, [name]: value }));
  };

  const handleRatingChange = (rating: number) => {
    setReviewForm(prev => ({ ...prev, rating }));
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 800));

    const newReview: Review = {
      id: reviews.length + 1,
      name: reviewForm.name,
      location: reviewForm.location,
      rating: reviewForm.rating,
      comment: reviewForm.comment,
      date: "Just now"
    };

    setReviews(prev => [newReview, ...prev]);
    setReviewForm({ name: "", location: "", rating: 5, comment: "" });
    setIsSubmitting(false);

    toast({
      title: "Thank you for your review!",
      description: "Your feedback helps us serve you better.",
    });
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const renderStars = (rating: number, interactive = false, onSelect?: (r: number) => void) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type={interactive ? "button" : undefined}
            onClick={interactive && onSelect ? () => onSelect(star) : undefined}
            className={interactive ? "cursor-pointer transition-transform hover:scale-110" : "cursor-default"}
            disabled={!interactive}
          >
            <Star
              className={`w-4 h-4 ${star <= rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`}
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <section 
      id="reviews" 
      className="py-16 md:py-24 bg-background"
      data-testid="section-reviews"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <Badge variant="secondary" className="mb-4 text-xs uppercase tracking-wider">
            Customer Love
          </Badge>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            What Our <span className="text-primary italic">Customers</span> Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Don't just take our word for it - hear from our happy customers who've 
            experienced the authentic taste of Parampara Bites.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {reviews.map((review) => (
            <Card 
              key={review.id}
              className="border-card-border hover-elevate transition-all duration-300 overflow-visible"
              data-testid={`card-review-${review.id}`}
            >
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-primary/20 mb-3" />
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  "{review.comment}"
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                      {getInitials(review.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground text-sm">{review.name}</p>
                    <p className="text-xs text-muted-foreground">{review.location}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  {renderStars(review.rating)}
                  <span className="text-xs text-muted-foreground">{review.date}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="max-w-2xl mx-auto border-card-border" data-testid="card-add-review">
          <CardContent className="p-6 md:p-8">
            <div className="text-center mb-6">
              <h3 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-2">
                Share Your Experience
              </h3>
              <p className="text-muted-foreground text-sm">
                Loved our Thekua? We'd love to hear from you!
              </p>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="review-name">Your Name</Label>
                  <Input
                    id="review-name"
                    name="name"
                    placeholder="Enter your name"
                    value={reviewForm.name}
                    onChange={handleFormChange}
                    required
                    data-testid="input-review-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="review-location">Location</Label>
                  <Input
                    id="review-location"
                    name="location"
                    placeholder="Your city"
                    value={reviewForm.location}
                    onChange={handleFormChange}
                    required
                    data-testid="input-review-location"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Your Rating</Label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => handleRatingChange(star)}
                      className="cursor-pointer transition-transform hover:scale-125 p-1"
                      data-testid={`button-star-${star}`}
                    >
                      <Star
                        className={`w-6 h-6 ${star <= reviewForm.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="review-comment">Your Review</Label>
                <Textarea
                  id="review-comment"
                  name="comment"
                  placeholder="Tell us about your experience with our Thekua..."
                  value={reviewForm.comment}
                  onChange={handleFormChange}
                  required
                  className="resize-none"
                  rows={4}
                  data-testid="input-review-comment"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full gap-2"
                disabled={isSubmitting}
                data-testid="button-submit-review"
              >
                {isSubmitting ? (
                  "Submitting..."
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Review
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

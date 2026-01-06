import { ArrowRight, Phone, PoundSterling } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="relative bg-gradient-to-br from-foreground to-foreground/90 rounded-3xl overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-8 p-8 md:p-12 lg:p-16">
            {/* Left - Content */}
            <div className="relative z-10">
              <span className="inline-block text-sm font-semibold text-primary mb-3">
                Ready to Sell?
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
                Get Your Free{" "}
                <span className="text-primary">Valuation Today</span>
              </h2>
              <p className="text-primary-foreground/80 mb-8 max-w-lg">
                Join thousands of happy sellers who got the best price for their
                car. No obligation, no pressure — just a fair offer.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="shadow-button group"
                >
                  Value My Car Now
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <Phone className="mr-2 w-5 h-5" />
                  Call Us Free
                </Button>
              </div>
            </div>

            {/* Right - Image & Stats */}
            <div className="relative hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&q=80"
                alt="Happy car seller"
                className="w-full h-80 object-cover rounded-2xl"
              />
              
              {/* Floating Stat */}
              <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-5 shadow-elevated">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <PoundSterling className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Average Sale</div>
                    <div className="text-2xl font-bold text-foreground">£7,500</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;

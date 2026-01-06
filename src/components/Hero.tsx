import { ArrowRight, Check, MapPin, PoundSterling, Clock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const Hero = () => {
  const [regNumber, setRegNumber] = useState("");

  const stats = [
    { icon: MapPin, value: "500+", label: "UK Branches" },
    { icon: PoundSterling, value: "£500M+", label: "Paid Out" },
    { icon: Clock, value: "30 mins", label: "Average Visit" },
  ];

  const benefits = ["Free Valuation", "No Obligation", "Takes 30 Seconds"];

  return (
    <section className="pt-32 pb-16 md:pb-24">
      <div className="container mx-auto px-4">
        {/* Trust Badge */}
        <div className="inline-flex items-center gap-2 bg-secondary/60 backdrop-blur-sm rounded-full px-4 py-2 mb-8 animate-fade-in">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400">★</span>
            ))}
          </div>
          <span className="text-sm font-medium text-foreground">
            Rated Excellent • 50,000+ Reviews
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
              Sell Your Car{" "}
              <span className="text-gradient">The Smart Way</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Get an instant valuation, book an appointment at any of our 500+ UK
              branches, and walk away with cash in hand. No haggling. No hidden
              fees. Just fair prices.
            </p>

            {/* Valuation Form */}
            <div className="bg-card rounded-2xl p-6 shadow-elevated mb-8" id="valuation">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="font-semibold text-foreground">
                  Get Your Free Instant Valuation
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="text"
                  placeholder="ENTER REGISTRATION (E.G. AB12 CDE)"
                  value={regNumber}
                  onChange={(e) => setRegNumber(e.target.value.toUpperCase())}
                  className="flex-1 h-14 text-center font-mono font-bold text-lg uppercase bg-muted border-2 border-muted focus:border-primary"
                />
                <Button size="lg" className="h-14 px-8 shadow-button group">
                  Value My Car
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-4 mt-4">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary" />
                    {benefit}
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Car Image */}
          <div className="relative animate-slide-in-right">
            {/* Main Car Image */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80"
                alt="Premium car ready for sale"
                className="w-full rounded-3xl shadow-elevated"
              />
              
              {/* Floating Valuation Badge */}
              <div className="absolute -top-4 -right-4 bg-card rounded-2xl p-4 shadow-elevated animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                    <PoundSterling className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Your Valuation</div>
                    <div className="text-2xl font-bold text-foreground">£8,450</div>
                  </div>
                </div>
              </div>

              {/* Sold Badge */}
              <div className="absolute -bottom-4 left-8 bg-card rounded-2xl px-5 py-3 shadow-elevated flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Sold in</div>
                  <div className="text-lg font-bold text-foreground">27 Minutes</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

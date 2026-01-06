import { ClipboardList, Calendar, Banknote, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      icon: ClipboardList,
      title: "Get Your Free Valuation",
      description:
        "Enter your registration number and receive an instant, accurate valuation based on real market data. No signup required.",
    },
    {
      number: "02",
      icon: Calendar,
      title: "Book Your Appointment",
      description:
        "Choose from 500+ branches across the UK. Pick a date and time that suits you — evening and weekend slots available.",
    },
    {
      number: "03",
      icon: Banknote,
      title: "Get Paid Same Day",
      description:
        "Visit your chosen branch for a quick vehicle inspection. Once complete, receive instant secure payment directly to your bank.",
    },
  ];

  const badges = ["No obligation", "Free valuation", "Takes 30 seconds"];

  return (
    <section className="py-20 bg-card" id="how-it-works">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-primary mb-3">
            Simple 3-Step Process
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Selling Made Effortless
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Our streamlined process gets you from valuation to payment in record time
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative bg-background rounded-2xl p-8 shadow-card hover:shadow-elevated transition-shadow"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Step Number */}
              <span className="absolute -top-4 left-8 text-6xl font-extrabold text-primary/10">
                {step.number}
              </span>
              
              {/* Icon */}
              <div className="relative z-10 w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <step.icon className="w-7 h-7 text-primary" />
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button size="lg" className="shadow-button px-8">
            Start Your Valuation
          </Button>
          <div className="flex flex-wrap justify-center gap-6 mt-6">
            {badges.map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="w-4 h-4 text-primary" />
                {badge}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

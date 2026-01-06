import { Zap, Shield, TrendingUp, Landmark, MapPin, Banknote, Star, Heart, PoundSterling } from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Complete the entire sale in under an hour. No endless negotiations or waiting around.",
    },
    {
      icon: Shield,
      title: "Completely Safe",
      description: "All transactions are secure and protected. We handle the paperwork, you handle the keys.",
    },
    {
      icon: TrendingUp,
      title: "Fair Market Prices",
      description: "Our valuations are based on live market data. No lowballing — just honest offers.",
    },
    {
      icon: Landmark,
      title: "Outstanding Finance",
      description: "Even if you still owe money on your car, we can settle it and pay you the difference.",
    },
    {
      icon: MapPin,
      title: "500+ UK Locations",
      description: "With branches everywhere, there's always one convenient for you. Book online 24/7.",
    },
    {
      icon: Banknote,
      title: "Instant Payment",
      description: "Walk away with your money the same day. Bank transfer or cheque — your choice.",
    },
  ];

  const trustStats = [
    { value: "4.9/5", label: "Customer Rating", icon: Star },
    { value: "50,000+", label: "Happy Reviews", icon: Heart },
    { value: "£500M+", label: "Paid to Sellers", icon: PoundSterling },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-primary mb-3">
            Trusted by 1 Million+ Customers
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose Cash 4 Any Car?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We've revolutionised car selling to make it stress-free, fast, and fair
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-card rounded-2xl p-6 shadow-card hover:shadow-elevated transition-all hover:-translate-y-1"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Stats */}
        <div className="bg-card rounded-3xl p-8 shadow-elevated">
          <div className="grid md:grid-cols-3 gap-8">
            {trustStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

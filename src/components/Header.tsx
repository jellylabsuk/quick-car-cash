import { Phone, Car } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const navItems = [
    { label: "Home", href: "#" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Get Valuation", href: "#valuation" },
    { label: "Find a Branch", href: "#" },
    { label: "FAQs", href: "#" },
    { label: "About Us", href: "#" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
            <Car className="w-6 h-6 text-accent-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-foreground leading-tight">
              CASH <span className="text-primary">4</span> ANY CAR
            </span>
            <span className="text-xs text-muted-foreground">
              Instant Cash • Fair Price • Same Day
            </span>
          </div>
        </div>

        {/* Navigation - Hidden on mobile */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Section */}
        <div className="flex items-center gap-4">
          <a
            href="tel:08001234567"
            className="hidden md:flex items-center gap-2 text-sm font-medium text-foreground"
          >
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
              <Phone className="w-4 h-4 text-accent" />
            </div>
            <span>0800 123 4567</span>
          </a>
          <Button className="shadow-button">
            Get Instant Valuation
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const chips = ["Startups", "Local Businesses", "Students", "Freelancers"];

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate opacity based on scroll. Complete fade out by 500px scroll depth.
  const contentOpacity = Math.max(0, 1 - scrollY / 500);
  const contentTranslateY = scrollY * 0.4; // Subtle parallax slide up

  return (
    <section className="relative h-full flex items-center justify-center w-full">
      {/* Main content layer */}
      <div 
        className="relative z-10 container mx-auto px-4 lg:px-8 pt-20 pb-20 w-full"
      >
        <div className="max-w-3xl">

          {/* Section label */}
          <div className="mb-6 opacity-0 animate-fade-up" style={{ animationDelay: "0s" }}>
            <span className="section-label">Init Services</span>
          </div>

          {/* Headline */}
          <h1
            className="font-heading text-[2rem] leading-[1.1] sm:text-4xl lg:text-6xl lg:leading-[1.1] font-extrabold mb-5 sm:mb-6 opacity-0 animate-fade-up"
            style={{ animationDelay: "0.12s" }}
          >
            <span className="text-dark-bg-foreground">We </span>
            <span className="text-gradient-primary">build, automate</span>
            <span className="text-dark-bg-foreground"> &amp; scale your digital presence</span>
          </h1>

          {/* Thin blue rule */}
          <div
            className="w-16 h-[2px] bg-primary mb-6 opacity-0 animate-fade-up"
            style={{ animationDelay: "0.22s" }}
          />

          {/* Subtext */}
          <p
            className="text-base sm:text-lg text-dark-bg-foreground/65 max-w-lg mb-8 sm:mb-10 opacity-0 animate-fade-up font-body leading-relaxed"
            style={{ animationDelay: "0.3s" }}
          >
            From landing pages to AI integrations — Init Services handles everything so you can focus on what matters most: growing your business.
          </p>

          {/* Buttons */}
          <div
            className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-10 opacity-0 animate-fade-up"
            style={{ animationDelay: "0.42s" }}
          >
            <Button
              variant="hero"
              size="lg"
              className="w-full sm:w-auto rounded px-8 text-base pointer-events-auto"
              onClick={() => {
                window.dispatchEvent(new CustomEvent("navToSlide", { detail: { index: 5 } }));
                window.scrollTo({ top: 5 * window.innerHeight, behavior: "smooth" });
              }}
            >
              Talk to Us <ArrowRight size={16} />
            </Button>
            <Button
              variant="heroOutline"
              size="lg"
              className="w-full sm:w-auto rounded px-8 text-base pointer-events-auto"
              onClick={() => {
                window.dispatchEvent(new CustomEvent("navToSlide", { detail: { index: 1 } }));
                window.scrollTo({ top: 1 * window.innerHeight, behavior: "smooth" });
              }}
            >
              Our Services ↓
            </Button>
          </div>

          {/* Trusted-by chips — square */}
          <div
            className="flex flex-wrap items-center gap-2 opacity-0 animate-fade-up"
            style={{ animationDelay: "0.55s" }}
          >
            <span className="text-xs text-dark-bg-foreground/35 font-medium mr-1 font-mono">trusted_by /</span>
            {chips.map((chip) => (
              <span
                key={chip}
                className="text-xs font-medium text-dark-bg-foreground/55 bg-dark-bg-foreground/5 border border-dark-bg-foreground/12 rounded px-2.5 py-1 hover:border-primary/50 hover:text-primary active:border-primary/50 active:text-primary transition-all duration-200"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator, also fades */}
      <div
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in will-change-[opacity]"
        style={{ opacity: contentOpacity, animationDelay: "1s" }}
      >
        <div className="w-px h-8 bg-dark-bg-foreground/20" />
        <ChevronDown size={16} className="text-dark-bg-foreground/30 animate-bounce" />
      </div>
    </section>
  );
};

export default HeroSection;

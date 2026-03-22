import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ContactFormModal from "@/components/ContactFormModal";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const CTASection = () => {
  const [formOpen, setFormOpen] = useState(false);
  const content = useScrollReveal({ threshold: 0.25 });

  return (
    <>
      <section className="pt-32 sm:pt-40 pb-8 sm:pb-12 border-t border-border/10 relative overflow-hidden">
        {/* Grid overlay */}
        <div className="absolute inset-0 grid-pattern pointer-events-none opacity-70" />
        {/* Blue corner glow */}
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[300px] pointer-events-none"
          style={{ background: "radial-gradient(ellipse at bottom left, hsl(219 61% 43% / 0.1) 0%, transparent 65%)" }}
        />

        <div
          ref={content.ref}
          className={`container mx-auto px-4 lg:px-8 relative z-10 transition-all duration-700 ${
            content.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Left-aligned content matching HeroSection guide */}
          <div className="relative max-w-2xl">
            {/* Ghost Number */}
            <div className="absolute -top-12 -left-4 sm:-top-20 sm:-left-8 text-[6rem] sm:text-[10rem] font-heading font-black leading-none pointer-events-none select-none text-outline opacity-20 -z-10">
              05
            </div>
            <span className="section-label mb-5 inline-flex relative z-10">Get Started</span>
            <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-8 mb-4 relative z-10">
              Ready to <span className="text-gradient-primary">transform</span><br className="hidden sm:block" /> your business?
            </h2>
            <div className="w-10 h-[2px] bg-primary mb-5" />
            <p className="text-muted-foreground text-sm sm:text-base mb-8 leading-relaxed max-w-lg">
              Let's build something extraordinary together. Get in touch and let Init Services take your business to the next level.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="hero"
                size="lg"
                className="w-full sm:w-auto rounded px-8 text-base"
                onClick={() => setFormOpen(true)}
              >
                Contact Us <ArrowRight size={16} />
              </Button>
              <Button
                variant="heroOutline"
                size="lg"
                className="w-full sm:w-auto rounded px-8 text-base"
                onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Our Work
              </Button>
            </div>
          </div>
        </div>
      </section>

      <ContactFormModal open={formOpen} onOpenChange={setFormOpen} />
    </>
  );
};

export default CTASection;

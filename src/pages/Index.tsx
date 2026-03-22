import { useState, useEffect, useRef } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import HowWeHelpSection from "@/components/HowWeHelpSection";
import StudentsSection from "@/components/StudentsSection";
import TeamSection from "@/components/TeamSection";
import CTASection from "@/components/CTASection";
import FooterSection from "@/components/FooterSection";
import heroBg from "@/assets/hero-bg.jpg";

const SLIDES = [
  HeroSection,
  ServicesSection,
  HowWeHelpSection,
  StudentsSection,
  TeamSection,
  CTASection
];

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const isNavigating = useRef(false);
  const navTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Intercept manual nav jumps to skip intermediate slide rendering
    const handleNavEvent = (e: Event) => {
      const targetIndex = (e as CustomEvent).detail.index;
      setActiveIndex(targetIndex);
      isNavigating.current = true;

      if (navTimeout.current) clearTimeout(navTimeout.current);
      // Suppress normal scroll-driven logic for duration of the smooth scroll
      navTimeout.current = setTimeout(() => {
        isNavigating.current = false;
      }, 1200);
    };

    window.addEventListener("navToSlide", handleNavEvent);
    return () => window.removeEventListener("navToSlide", handleNavEvent);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (isNavigating.current) return; // Skip updating slides if currently undergoing a nav jump

      // 1 height of scrolling = 1 slide transition
      const height = window.innerHeight;
      let index = Math.round(window.scrollY / height);
      index = Math.max(0, Math.min(index, SLIDES.length - 1));
      setActiveIndex(index);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Trigger once on mount to set correct slide if already scrolled
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="bg-dark text-foreground">
      <Navbar />

      {/* The tall wrapper containing the sticky block */}
      <div className="relative w-full" style={{ height: `${SLIDES.length * 100}svh` }}>

        {/* Single Sticky Frame for Slides */}
        <div className="sticky top-0 w-full h-[100svh] overflow-hidden z-0 bg-dark">
          {/* Global Hero Background */}
          <div className="absolute inset-0 z-0">
            <img src={heroBg} alt="" className="w-full h-full object-cover opacity-20" />
            <div className="absolute inset-0 bg-gradient-hero" />
            <div className="absolute inset-0 grid-pattern pointer-events-none" />
            <div
              className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
              style={{ background: "radial-gradient(ellipse at top right, hsl(219 61% 43% / 0.12) 0%, transparent 65%)" }}
            />
          </div>

          {/* Slides Container */}
          <div className="relative z-10 w-full h-full flex items-center justify-center">
            {SLIDES.map((SlideComponent, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={index}
                  className={`absolute inset-0 w-full h-full transition-opacity duration-[800ms] ease-in-out flex items-center justify-center overflow-y-auto ${isActive ? "opacity-100 pointer-events-auto z-20" : "opacity-0 pointer-events-none z-10"
                    }`}
                >
                  <div className="w-full h-full">
                    <SlideComponent />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer naturally comes AFTER the slide section and scrolls normally */}
      <div className="relative z-10 bg-dark border-t border-border/10">
        <FooterSection />
      </div>
    </div>
  );
};

export default Index;

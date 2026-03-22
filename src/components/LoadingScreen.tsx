import { useState, useEffect, useRef } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

const CIRCLE_RADIUS = 120;
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;
const LOAD_DURATION = 1800;
const LOGO_DISPLAY_DURATION = 1500; // 1.5 sec company name

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "fadingCircle" | "showLogo" | "fadingOut">("loading");
  const startTime = useRef<number>(0);
  const rafId = useRef<number>(0);

  // Animate progress from 0 → 100
  useEffect(() => {
    startTime.current = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime.current;
      const pct = Math.min(100, (elapsed / LOAD_DURATION) * 100);
      setProgress(Math.round(pct));

      if (pct < 100) {
        rafId.current = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setPhase("fadingCircle"), 250);
      }
    };

    rafId.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId.current);
  }, []);

  // Phase transitions
  useEffect(() => {
    if (phase === "fadingCircle") {
      const t = setTimeout(() => setPhase("showLogo"), 600);
      return () => clearTimeout(t);
    }
    if (phase === "showLogo") {
      const t = setTimeout(() => setPhase("fadingOut"), LOGO_DISPLAY_DURATION);
      return () => clearTimeout(t);
    }
    if (phase === "fadingOut") {
      const t = setTimeout(() => onComplete(), 800);
      return () => clearTimeout(t);
    }
  }, [phase, onComplete]);

  const strokeDashoffset = CIRCLE_CIRCUMFERENCE - (progress / 100) * CIRCLE_CIRCUMFERENCE;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-700 ${
        phase === "fadingOut" ? "opacity-0" : "opacity-100"
      }`}
      style={{ backgroundColor: "#02060E" }}
    >
      {/* Techy ambient grid */}
      <div className="absolute inset-0 grid-pattern pointer-events-none opacity-30" />

      {/* Scanline effect */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)",
        }}
      />

      {/* Glow behind circle */}
      <div
        className="absolute w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(3,86,197,0.12) 0%, transparent 70%)",
          opacity: phase === "loading" ? 1 : 0,
          transition: "opacity 0.6s ease",
        }}
      />

      {/* Circle + Percentage */}
      <div
        className={`flex flex-col items-center gap-4 transition-all duration-500 ${
          phase === "loading" ? "opacity-100 scale-100" : phase === "fadingCircle" ? "opacity-0 scale-95" : "hidden"
        }`}
      >
        <div className="relative w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] flex items-center justify-center">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 360 360"
            className="-rotate-90"
          >
            {/* Background circle (white outline) */}
            <circle
              cx="180"
              cy="180"
              r={CIRCLE_RADIUS}
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="2"
            />
            {/* Tick marks around the circle */}
            {Array.from({ length: 60 }).map((_, i) => {
              const angle = (i / 60) * 360;
              const rad = (angle * Math.PI) / 180;
              const isMajor = i % 5 === 0;
              const innerR = isMajor ? CIRCLE_RADIUS + 10 : CIRCLE_RADIUS + 12;
              const outerR = isMajor ? CIRCLE_RADIUS + 20 : CIRCLE_RADIUS + 17;
              return (
                <line
                  key={i}
                  x1={180 + innerR * Math.cos(rad)}
                  y1={180 + innerR * Math.sin(rad)}
                  x2={180 + outerR * Math.cos(rad)}
                  y2={180 + outerR * Math.sin(rad)}
                  stroke={isMajor ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.06)"}
                  strokeWidth={isMajor ? 1.5 : 0.5}
                />
              );
            })}
            {/* Progress circle (royal blue fill) */}
            <circle
              cx="180"
              cy="180"
              r={CIRCLE_RADIUS}
              fill="none"
              stroke="#0356C5"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={CIRCLE_CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: "stroke-dashoffset 0.05s linear" }}
            />
            {/* Outer glow ring */}
            <circle
              cx="180"
              cy="180"
              r={CIRCLE_RADIUS}
              fill="none"
              stroke="rgba(3, 86, 197, 0.25)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={CIRCLE_CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: "stroke-dashoffset 0.05s linear", filter: "blur(6px)" }}
            />
          </svg>
          {/* Percentage text inside circle */}
          <div className="absolute flex flex-col items-center">
            <span
              className="font-heading text-4xl sm:text-5xl font-bold tracking-widest tabular-nums"
              style={{ color: "#FFFFFF" }}
            >
              {progress}
            </span>
            <span className="font-heading text-xs sm:text-sm font-medium tracking-[0.3em] text-white/40 mt-1">
              PERCENT
            </span>
          </div>
        </div>
        {/* Status text */}
        <span className="font-heading text-[10px] tracking-[0.4em] text-white/30 uppercase">
          Initializing Systems
        </span>
      </div>

      {/* Logo: "Init Services" */}
      <div
        className={`absolute flex flex-col items-center justify-center gap-3 transition-all duration-700 ${
          phase === "showLogo" || phase === "fadingOut"
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-[0.15em] uppercase">
          <span style={{ color: "#0356C5" }}>Init</span>{" "}
          <span style={{ color: "#FFFFFF" }}>Services</span>
        </h1>
        <div className="w-16 h-[2px] bg-[#0356C5] opacity-60" />
        <span className="font-heading text-[10px] tracking-[0.5em] text-white/30 uppercase">
          Digital Transformation Partner
        </span>
      </div>
    </div>
  );
};

export default LoadingScreen;

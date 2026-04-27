"use client";

import React, { useEffect, useRef } from "react";

const gold = {
  light: "#E8D48B",
  main: "#C9A84C",
  dark: "#A68A3E",
  muted: "#8A7035",
};

export default function Hero() {
  const gradientRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const words = document.querySelectorAll<HTMLElement>(".word");
    words.forEach((word) => {
      const delay = parseInt(word.getAttribute("data-delay") || "0", 10);
      setTimeout(() => {
        word.style.animation = "word-appear 0.8s ease-out forwards";
      }, delay);
    });

    const gradient = gradientRef.current;
    function onMouseMove(e: MouseEvent) {
      if (gradient) {
        gradient.style.left = e.clientX - 192 + "px";
        gradient.style.top = e.clientY - 192 + "px";
        gradient.style.opacity = "1";
      }
    }
    function onMouseLeave() {
      if (gradient) gradient.style.opacity = "0";
    }
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);

    words.forEach((word) => {
      word.addEventListener("mouseenter", () => {
        word.style.textShadow = `0 0 30px ${gold.main}80`;
      });
      word.addEventListener("mouseleave", () => {
        word.style.textShadow = "none";
      });
    });

    function onClick(e: MouseEvent) {
      const ripple = document.createElement("div");
      ripple.style.position = "fixed";
      ripple.style.left = e.clientX + "px";
      ripple.style.top = e.clientY + "px";
      ripple.style.width = "4px";
      ripple.style.height = "4px";
      ripple.style.background = `${gold.main}99`;
      ripple.style.borderRadius = "50%";
      ripple.style.transform = "translate(-50%, -50%)";
      ripple.style.pointerEvents = "none";
      ripple.style.animation = "hero-pulse-glow 1s ease-out forwards";
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 1000);
    }
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <section
      id="hero"
      className="h-screen min-h-[700px] max-h-[1100px] bg-gradient-to-br from-[#0A0A0A] via-black to-[#141414] overflow-hidden relative w-full"
    >
      {/* Grid SVG Background */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke={`${gold.main}0A`} strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <line x1="0" y1="20%" x2="100%" y2="20%" className="grid-line" style={{ animationDelay: "0.5s" }} />
        <line x1="0" y1="80%" x2="100%" y2="80%" className="grid-line" style={{ animationDelay: "1s" }} />
        <line x1="20%" y1="0" x2="20%" y2="100%" className="grid-line" style={{ animationDelay: "1.5s" }} />
        <line x1="80%" y1="0" x2="80%" y2="100%" className="grid-line" style={{ animationDelay: "2s" }} />
        <line x1="50%" y1="0" x2="50%" y2="100%" className="grid-line" style={{ animationDelay: "2.5s", opacity: 0.05 }} />
        <line x1="0" y1="50%" x2="100%" y2="50%" className="grid-line" style={{ animationDelay: "3s", opacity: 0.05 }} />
        <circle cx="20%" cy="20%" r="2" className="detail-dot" style={{ animationDelay: "3s" }} />
        <circle cx="80%" cy="20%" r="2" className="detail-dot" style={{ animationDelay: "3.2s" }} />
        <circle cx="20%" cy="80%" r="2" className="detail-dot" style={{ animationDelay: "3.4s" }} />
        <circle cx="80%" cy="80%" r="2" className="detail-dot" style={{ animationDelay: "3.6s" }} />
        <circle cx="50%" cy="50%" r="1.5" className="detail-dot" style={{ animationDelay: "4s" }} />
      </svg>

      {/* Corner elements */}
      <div className="corner-element top-8 left-8" style={{ animationDelay: "4s" }}>
        <div className="absolute top-0 left-0 w-2 h-2 opacity-30" style={{ background: gold.light }} />
      </div>
      <div className="corner-element top-8 right-8" style={{ animationDelay: "4.2s" }}>
        <div className="absolute top-0 right-0 w-2 h-2 opacity-30" style={{ background: gold.light }} />
      </div>
      <div className="corner-element bottom-8 left-8" style={{ animationDelay: "4.4s" }}>
        <div className="absolute bottom-0 left-0 w-2 h-2 opacity-30" style={{ background: gold.light }} />
      </div>
      <div className="corner-element bottom-8 right-8" style={{ animationDelay: "4.6s" }}>
        <div className="absolute bottom-0 right-0 w-2 h-2 opacity-30" style={{ background: gold.light }} />
      </div>

      {/* Floating particles */}
      <div className="floating-element" style={{ top: "25%", left: "12%", animationDelay: "5s" }} />
      <div className="floating-element" style={{ top: "60%", left: "88%", animationDelay: "5.5s" }} />
      <div className="floating-element" style={{ top: "35%", left: "8%", animationDelay: "6s" }} />
      <div className="floating-element" style={{ top: "70%", left: "92%", animationDelay: "6.5s" }} />

      {/* ===== MAIN CONTENT ===== */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center px-6 md:px-16 xl:px-24">

        {/* Top badge */}
        <div className="absolute top-24 md:top-28 left-1/2 -translate-x-1/2 text-center">
          <div
            className="opacity-0 inline-block border px-5 py-2"
            style={{
              borderColor: `${gold.main}30`,
              animation: "word-appear 0.8s ease-out forwards",
              animationDelay: "0.3s",
            }}
          >
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] font-light" style={{ color: gold.main }}>
              North America&apos;s #1 Retail &amp; Entertainment Destination
            </span>
          </div>
        </div>

        {/* Center block */}
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Title */}
          <h1 className="font-serif font-bold leading-[0.9] tracking-tight mb-8">
            <span
              className="word word-lg text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-white"
              data-delay="800"
            >
              Mall
            </span>
            <span
              className="word word-lg text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-white/70 font-light italic"
              data-delay="1000"
            >
              of
            </span>
            <span
              className="word word-lg text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl"
              data-delay="1200"
              style={{ color: gold.main }}
            >
              America
            </span>
          </h1>

          {/* Gold divider */}
          <div
            className="w-20 h-[1px] mx-auto mb-8 opacity-0"
            style={{
              background: `linear-gradient(to right, transparent, ${gold.main}, transparent)`,
              animation: "word-appear 0.8s ease-out forwards",
              animationDelay: "1.5s",
            }}
          />

          {/* Subtitle line 1 */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-light leading-relaxed mb-3" style={{ color: gold.light }}>
            <span className="word" data-delay="1700">5.6 million square feet</span>
            <span className="word" data-delay="1900" style={{ color: `${gold.main}60` }}>&bull;</span>
            <span className="word" data-delay="2100">520+ world-class brands</span>
          </p>

          {/* Subtitle line 2 */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-light leading-relaxed mb-6" style={{ color: gold.light }}>
            <span className="word" data-delay="2300">42 million annual visitors</span>
          </p>

          {/* Tagline */}
          <p className="text-sm sm:text-base md:text-lg font-extralight leading-relaxed mb-10" style={{ color: "#A0A0A0" }}>
            <span className="word" data-delay="2600">This is where the world comes to</span>
            <span className="word" data-delay="2900" style={{ color: gold.main, fontWeight: 400 }}>shop</span>
            <span className="word" data-delay="2900">,</span>
            <span className="word" data-delay="3100" style={{ color: gold.main, fontWeight: 400 }}>play</span>
            <span className="word" data-delay="3100">,</span>
            <span className="word" data-delay="3300">and</span>
            <span className="word" data-delay="3500" style={{ color: gold.main, fontWeight: 400 }}>connect.</span>
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0"
            style={{ animation: "word-appear 1s ease-out forwards", animationDelay: "3.8s" }}
          >
            <a
              href="#why-moa"
              className="group relative inline-flex items-center justify-center px-10 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] transition-all duration-300 overflow-hidden"
              style={{ background: gold.main, color: "#0A0A0A", border: `1px solid ${gold.main}` }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = gold.light;
                e.currentTarget.style.borderColor = gold.light;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = gold.main;
                e.currentTarget.style.borderColor = gold.main;
              }}
            >
              Discover the Opportunity
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-10 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] bg-transparent transition-all duration-300"
              style={{ color: gold.main, border: `1px solid ${gold.main}` }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = gold.main;
                e.currentTarget.style.color = "#0A0A0A";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = gold.main;
              }}
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Bottom section */}
        <div className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 text-center w-full px-6">
          {/* Bottom divider */}
          <div
            className="w-12 h-[1px] mx-auto mb-5 opacity-0"
            style={{
              background: `linear-gradient(to right, transparent, ${gold.main}, transparent)`,
              animation: "word-appear 0.8s ease-out forwards",
              animationDelay: "4.2s",
            }}
          />

          {/* Business paths */}
          <div
            className="opacity-0 flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3 text-[10px] sm:text-xs uppercase tracking-[0.2em] font-light mb-6"
            style={{
              color: `${gold.main}AA`,
              animation: "word-appear 0.8s ease-out forwards",
              animationDelay: "4.5s",
            }}
          >
            <span>Leasing Opportunities</span>
            <span style={{ color: `${gold.main}40` }}>|</span>
            <span>Brand Partnerships</span>
            <span style={{ color: `${gold.main}40` }}>|</span>
            <span>Event Bookings</span>
          </div>

          {/* Scroll indicator */}
          <div
            className="flex flex-col items-center gap-2 opacity-0"
            style={{ animation: "word-appear 1s ease-out forwards", animationDelay: "5s" }}
          >
            <span className="text-[9px] uppercase tracking-[0.3em]" style={{ color: "#666" }}>
              Scroll
            </span>
            <div className="w-[1px] h-6" style={{ background: `linear-gradient(to bottom, ${gold.main}60, transparent)` }} />
          </div>
        </div>
      </div>

      {/* Mouse gradient */}
      <div
        ref={gradientRef}
        className="fixed pointer-events-none w-96 h-96 rounded-full blur-3xl transition-all duration-500 ease-out opacity-0 z-0"
        style={{ background: `radial-gradient(circle, ${gold.main}0D 0%, transparent 100%)` }}
      />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0A0A0A] to-transparent z-20 pointer-events-none" />
    </section>
  );
}

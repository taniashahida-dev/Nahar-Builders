"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  companyInfo,
  heroSlides,
  coreCapabilitiesStrip,
} from "@/data/naharData";
import {
  ArrowRightIcon,
  ChevronIcon,
  ShieldCheckIcon,
  MapPinIcon,
} from "./Icons";

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <section
      id="home"
      className="relative bg-[var(--slate-deep)] text-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 overflow-hidden blueprint-grid"
    >
      {/* Ambient copper & slate radial accents */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #c25e28 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 w-[360px] h-[360px] rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, #38bdf8 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-semibold tracking-wider uppercase">
                <MapPinIcon className="w-3.5 h-3.5 text-[var(--accent-copper)]" />
                {companyInfo.heroBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--slate-panel)] border border-slate-700 font-mono text-[11px] text-slate-300">
                <ShieldCheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                {companyInfo.tradeLicense}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-white">
              {companyInfo.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {companyInfo.heroDescription}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-md bg-[var(--accent-copper)] hover:bg-[var(--accent-copper-hover)] text-white font-semibold text-sm sm:text-base transition-all shadow-lg shadow-[#c25e28]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--slate-deep)] focus-visible:ring-[var(--accent-copper)]"
              >
                Explore Projects
                <ArrowRightIcon className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-md bg-white/5 hover:bg-white/10 border border-white/20 text-white font-semibold text-sm sm:text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--slate-deep)] focus-visible:ring-white"
              >
                Contact Us
              </a>
            </div>

            {/* Verified Capability Strip */}
            <div className="pt-6 border-t border-white/10">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-3">
                Core Disciplines
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {coreCapabilitiesStrip.map((item, idx) => (
                  <div
                    key={item}
                    className="rounded-md bg-white/[0.04] border border-white/10 px-3.5 py-2.5"
                  >
                    <span className="block font-mono text-[10px] text-[var(--accent-copper)] mb-0.5">
                      0{idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-slate-100 leading-snug block">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Architectural Showcase Frame */}
          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-white/15 bg-[var(--slate-panel)] shadow-2xl">
              {/* Image Viewport */}
              <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/4.3] w-full overflow-hidden">
                {heroSlides.map((slide, idx) => (
                  <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-700 ${
                      idx === activeIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                      priority={idx === 0}
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0b1322] via-[#0b1322]/30 to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                ))}

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                  <span className="px-3 py-1 rounded bg-[#0b1322]/85 backdrop-blur-sm border border-white/15 font-mono text-[11px] uppercase tracking-wider text-amber-300">
                    {currentSlide.tag}
                  </span>
                </div>

                {/* Bottom Info & Controls */}
                <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-6">
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    {currentSlide.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    {currentSlide.subtitle}
                  </p>

                  <div className="mt-4 pt-4 border-t border-white/15 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2" role="tablist" aria-label="Hero showcase slides">
                      {heroSlides.map((slide, idx) => (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={idx === activeIndex}
                          aria-label={`View slide ${idx + 1}: ${slide.title}`}
                          onClick={() => setActiveIndex(idx)}
                          className={`h-1.5 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                            idx === activeIndex
                              ? "w-8 bg-[var(--accent-copper)]"
                              : "w-3 bg-white/30 hover:bg-white/60"
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous showcase image"
                        className="p-2 rounded-md bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <ChevronIcon direction="left" className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next showcase image"
                        className="p-2 rounded-md bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <ChevronIcon direction="right" className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

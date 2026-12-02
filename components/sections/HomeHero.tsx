"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";
import { SparkleDoodle, SketchArrow } from "../doodles/DoodleIcons";
import { CheeryFlipbook } from "../hero/CheeryFlipbook";
import { ArrowRight, Compass } from "lucide-react";

export function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);
  const underlineRef = useRef<SVGSVGElement>(null);

  const pillars = [
    { word: "CARICATURE.", desc: "cheery_caricature", color: "text-amber-900 bg-amber-50/80 border-amber-200" },
    { word: "PAINT.", desc: "cheerys_art", color: "text-purple-900 bg-purple-50/80 border-purple-200" },
    { word: "TEACH.", desc: "anim_daddy", color: "text-blue-900 bg-blue-50/80 border-blue-200" },
    { word: "PERSONALISE.", desc: "cheerys_tees", color: "text-orange-950 bg-orange-50/80 border-orange-200" },
  ];

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      // Draw scribble underline path
      const underlinePath = underlineRef.current?.querySelector("path");
      if (underlinePath) {
        const len = underlinePath.getTotalLength();
        gsap.set(underlinePath, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.35 } });

      tl.from(".hero-badge", {
        y: -10,
        opacity: 0,
        duration: 0.3,
      })
        .from(
          ".hero-title-char",
          {
            y: 24,
            opacity: 0,
            stagger: 0.025,
            duration: 0.35,
            ease: "back.out(1.2)",
          },
          "-=0.2"
        );

      if (underlinePath) {
        tl.to(
          underlinePath,
          {
            strokeDashoffset: 0,
            duration: 0.45,
            ease: "power2.inOut",
          },
          "-=0.25"
        );
      }

      tl.from(
        ".hero-tagline",
        {
          y: 12,
          opacity: 0,
          duration: 0.3,
        },
        "-=0.3"
      )
        .from(
          ".hero-subcopy",
          {
            y: 10,
            opacity: 0,
            duration: 0.3,
          },
          "-=0.25"
        )
        .from(
          ".hero-pillar",
          {
            y: 12,
            opacity: 0,
            stagger: 0.03,
            duration: 0.3,
          },
          "-=0.2"
        )
        .from(
          ".hero-cta",
          {
            y: 8,
            opacity: 0,
            stagger: 0.05,
            duration: 0.3,
          },
          "-=0.2"
        );
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative lg:min-h-[85vh] flex items-center justify-center pt-20 sm:pt-24 pb-10 sm:pb-12 overflow-hidden border-b border-stone-200/80 paper-texture"
    >
      {/* Background ambient lighting */}
      <div className="absolute -top-12 -right-12 w-96 h-96 rounded-full bg-amber-100/40 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-blue-100/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Main Hero Copy & Identity */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Top Eyebrow Tag */}
            <div className="hero-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-900 text-stone-100 text-xs font-mono tracking-wider uppercase mb-3 sm:mb-4 w-fit shadow-xs">
              <SparkleDoodle size={14} className="text-amber-400" />
              The Creative Umbrella of Cheery
            </div>

            {/* Giant Typographic Title with animated letters */}
            <div className="relative">
              <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black font-serif tracking-tighter text-stone-950 leading-[0.9] flex flex-wrap">
                {"CHEERYS".split("").map((char, index) => (
                  <span key={index} className="hero-title-char inline-block">
                    {char}
                  </span>
                ))}
              </h1>
              <div className="mt-1">
                <svg
                  ref={underlineRef}
                  width="320"
                  height="16"
                  viewBox="0 0 200 18"
                  fill="none"
                  className="text-amber-500 w-48 sm:w-72 md:w-96 overflow-visible"
                >
                  <path
                    d="M3 14C35 5 80 16 115 7C145 -1 180 15 197 9"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Supporting Core Positioning Message */}
            <p className="hero-tagline mt-4 sm:mt-5 text-xl sm:text-2xl md:text-3xl font-serif italic text-stone-800 leading-snug">
              &ldquo;One name. Four expressions. One creative culture.&rdquo;
            </p>

            <p className="hero-subcopy mt-3 text-stone-600 text-base sm:text-lg max-w-xl leading-relaxed">
              Cheerys brings together four distinct creative ventures—caricatures, fine canvas art, animation mentoring, and custom apparel—connected by one vision: to create, paint, teach, and personalise with heart.
            </p>

            {/* Four Action Pillars */}
            <div className="mt-5 sm:mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-3xl">
              {pillars.map((pillar) => (
                <div
                  key={pillar.word}
                  className={`hero-pillar p-2.5 rounded-xl border text-center transition-transform hover:-translate-y-1 shadow-xs ${pillar.color}`}
                >
                  <span className="block text-[10px] sm:text-[11px] font-black font-mono tracking-tight sm:tracking-wider truncate">
                    {pillar.word}
                  </span>
                  <span className="block text-[10px] text-stone-600 font-sans mt-0.5">
                    {pillar.desc}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href="#creative-worlds"
                className="hero-cta inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-stone-950 text-white font-mono text-sm font-semibold hover:bg-amber-600 transition-colors shadow-md group"
              >
                <Compass className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform" />
                Explore The Creative Worlds
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/about"
                className="hero-cta inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border-2 border-stone-800 text-stone-900 font-mono text-sm font-semibold hover:bg-stone-50 transition-colors shadow-xs"
              >
                Meet Cheery
              </Link>
            </div>
          </div>

          {/* Right Hero Artwork — Primary Stop-Motion Cheery Flipbook */}
          <div className="lg:col-span-5 relative flex flex-col justify-center items-center">
            <CheeryFlipbook />

            {/* Doodle floating arrow pointing down into story */}
            <div className="hidden sm:block absolute -bottom-10 -left-8 text-stone-800 rotate-12 pointer-events-none">
              <SketchArrow direction="curved-down" />
              <span className="block font-mono text-[11px] text-stone-500 -mt-2 ml-4">
                Scroll for the four expressions
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

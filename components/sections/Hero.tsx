"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { useEffect, useState } from "react";

const stats = [
  { value: "120+", label: "Projects delivered" },
  { value: "98%", label: "Client satisfaction" },
  { value: "3×", label: "Average ROI boost" },
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gray-950">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
        {/* Blue glow orbs */}
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-blue-electric/8 blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-blue-electric/5 blur-[100px]" />
        {/* Diagonal accent line */}
        <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-blue-electric/20 to-transparent" style={{ right: "20%" }} />
      </div>

      <div className="container-max section-padding w-full pt-32 lg:pt-40">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            {/* Label */}
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-electric/30 bg-blue-electric/10 mb-8"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(16px)",
                transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-electric animate-pulse" />
              <span className="text-blue-electric-light text-xs font-semibold tracking-widest uppercase">
                Web Design & AI Automation
              </span>
            </div>

            {/* Headline */}
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6 text-balance"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(24px)",
                transition: "opacity 0.7s ease-out 100ms, transform 0.7s ease-out 100ms",
              }}
            >
              Websites That{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-blue-electric-light via-blue-400 to-blue-electric bg-clip-text text-transparent">
                  Grow
                </span>
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-blue-electric-light to-blue-electric opacity-60" />
              </span>
              {" "}Businesses.
            </h1>

            {/* Subheadline */}
            <p
              className="text-gray-400 text-xl leading-relaxed mb-10 max-w-lg"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(24px)",
                transition: "opacity 0.7s ease-out 200ms, transform 0.7s ease-out 200ms",
              }}
            >
              Premium websites and AI automation solutions for ambitious businesses.
              We turn your digital presence into your most powerful sales tool.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row gap-4 mb-16"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(24px)",
                transition: "opacity 0.7s ease-out 300ms, transform 0.7s ease-out 300ms",
              }}
            >
              <Link
                href="/contact"
                className="btn-primary text-base px-8 py-4 group"
              >
                Book a Call
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </Link>
              <Link
                href="/services"
                className="btn-secondary text-base px-8 py-4 group"
              >
                <Play size={16} className="text-blue-electric" />
                View Services
              </Link>
            </div>

            {/* Stats */}
            <div
              className="flex flex-wrap gap-8"
              style={{
                opacity: mounted ? 1 : 0,
                transition: "opacity 0.7s ease-out 400ms",
              }}
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-3xl font-bold text-white">
                    {stat.value}
                  </span>
                  <span className="text-gray-500 text-sm">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div
            className="relative hidden lg:block"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateX(0)" : "translateX(40px)",
              transition: "opacity 0.8s ease-out 200ms, transform 0.8s ease-out 200ms",
            }}
          >
            {/* Main card */}
            <div className="relative">
              <div className="card-glass p-8 rounded-3xl border border-gray-800 shadow-card">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                  <div className="flex-1 ml-2 h-6 rounded-md bg-gray-800 flex items-center px-3">
                    <span className="text-gray-500 text-xs font-mono">northvail.com</span>
                  </div>
                </div>

                {/* Mockup content */}
                <div className="space-y-4">
                  <div className="h-2 bg-gray-800 rounded-full w-3/4" />
                  <div className="h-2 bg-gray-800 rounded-full w-1/2" />
                  <div className="h-24 bg-gradient-to-br from-blue-electric/20 to-transparent rounded-xl border border-blue-electric/20 mt-6 flex items-center justify-center">
                    <div className="text-blue-electric text-xs font-mono">
                      hero_section.tsx
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="h-16 rounded-lg bg-gray-800/80 border border-gray-700/50" />
                    ))}
                  </div>
                  <div className="flex gap-3 mt-2">
                    <div className="h-8 w-24 rounded-lg bg-blue-electric/80" />
                    <div className="h-8 w-20 rounded-lg bg-gray-800 border border-gray-700" />
                  </div>
                </div>
              </div>

              {/* Floating metric card */}
              <div className="absolute -right-8 top-12 card-glass px-5 py-4 rounded-2xl shadow-card border border-gray-800 flex items-center gap-3 animate-pulse">
                <div className="w-8 h-8 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <span className="text-green-400 text-sm font-bold">↑</span>
                </div>
                <div>
                  <div className="text-white font-bold text-sm">+240%</div>
                  <div className="text-gray-500 text-xs">Conversion rate</div>
                </div>
              </div>

              {/* Floating AI badge */}
              <div className="absolute -left-8 bottom-16 card-glass px-4 py-3 rounded-2xl shadow-card border border-blue-electric/30">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-blue-electric/20 flex items-center justify-center">
                    <span className="text-blue-electric text-xs">AI</span>
                  </div>
                  <span className="text-white text-xs font-medium">Automation active</span>
                  <span className="w-2 h-2 rounded-full bg-blue-electric animate-pulse ml-1" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-gray-400 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gray-400 to-transparent" />
      </div>
    </section>
  );
}

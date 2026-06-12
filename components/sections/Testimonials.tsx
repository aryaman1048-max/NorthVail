"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote:
      "NorthVail transformed our online presence completely. Our leads went from 20 a month to over 140 within 60 days of the new site going live. The ROI has been insane.",
    author: "Sarah Mitchell",
    role: "CEO, Apex Financial Group",
    avatar: "SM",
    rating: 5,
  },
  {
    quote:
      "The AI automation they built for our customer onboarding saved us 30+ hours per week. It paid for itself in the first month. These guys are seriously talented.",
    author: "James Okafor",
    role: "Founder, CloudOps Pro",
    avatar: "JO",
    rating: 5,
  },
  {
    quote:
      "Working with NorthVail felt like having an in-house team that genuinely cared. Transparent communication, ahead-of-schedule delivery, and the site looks incredible.",
    author: "Priya Nair",
    role: "Marketing Director, Elevate Brands",
    avatar: "PN",
    rating: 5,
  },
  {
    quote:
      "Our Google rankings went from page 5 to page 1 for our key terms within four months. I didn't think that was possible without black-hat tactics, but here we are.",
    author: "Tom Reinhardt",
    role: "Owner, Pacific Realty Group",
    avatar: "TR",
    rating: 5,
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setActive((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  const t = testimonials[active];

  return (
    <section className="bg-gray-950 border-t border-gray-800/60">
      <div className="container-max section-padding">
        <AnimateIn className="text-center mb-16">
          <p className="section-label mx-auto justify-center">
            <span className="w-1 h-4 bg-blue-electric rounded-full" />
            Client Stories
          </p>
          <h2 className="section-title mx-auto max-w-2xl">
            Results That Speak for Themselves
          </h2>
        </AnimateIn>

        {/* Main testimonial */}
        <div className="max-w-4xl mx-auto">
          <div className="card-glass p-8 lg:p-12 rounded-3xl border border-gray-800 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-electric/5 rounded-full blur-[60px] pointer-events-none" />

            <Quote size={48} className="text-blue-electric/20 mb-6" />

            <blockquote className="text-white text-xl lg:text-2xl leading-relaxed font-medium mb-8 relative z-10">
              &ldquo;{t.quote}&rdquo;
            </blockquote>

            <div className="flex items-center justify-between flex-wrap gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-electric to-blue-electric-dark flex items-center justify-center text-white font-bold text-sm shadow-blue-sm">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white font-semibold">{t.author}</div>
                  <div className="text-gray-400 text-sm">{t.role}</div>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(t.rating)].map((_, i) => (
                  <span key={i} className="text-amber-400 text-lg">★</span>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-electric/50 transition-all duration-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    active === i
                      ? "w-8 bg-blue-electric"
                      : "w-2 bg-gray-700 hover:bg-gray-500"
                  )}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-electric/50 transition-all duration-200"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Social proof row */}
        <AnimateIn className="mt-16 pt-12 border-t border-gray-800/60">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-center">
            {[
              { value: "120+", label: "Projects Delivered" },
              { value: "98%", label: "Satisfaction Rate" },
              { value: "4.9/5", label: "Average Rating" },
              { value: "60+", label: "Happy Clients" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="text-3xl font-bold text-white mb-1">{stat.value}</span>
                <span className="text-gray-400 text-sm">{stat.label}</span>
              </div>
            ))}
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

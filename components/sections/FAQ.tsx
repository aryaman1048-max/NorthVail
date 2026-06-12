"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "How long does it take to build a website?",
    answer:
      "Most projects take 4–8 weeks from kickoff to launch, depending on complexity. We'll give you a precise timeline after our initial discovery call. We've never missed a deadline.",
  },
  {
    question: "What makes NorthVail different from other agencies?",
    answer:
      "We focus on results, not just aesthetics. Every design decision is backed by conversion-rate best practices, and we track real business metrics — leads, sales, and ROI — not just traffic.",
  },
  {
    question: "Do you work with businesses in any industry?",
    answer:
      "Yes. We've built for finance, healthcare, SaaS, e-commerce, real estate, and professional services. Our process adapts to your industry and your customers.",
  },
  {
    question: "What is AI automation and how can it help my business?",
    answer:
      "AI automation uses intelligent software to handle repetitive tasks — lead qualification, customer support, appointment scheduling, data processing, and more. It frees your team for high-value work and often pays for itself within months.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes. We offer flexible maintenance plans covering security updates, performance monitoring, content updates, and priority support. We're a long-term partner, not a one-and-done vendor.",
  },
  {
    question: "How much does a website cost?",
    answer:
      "Projects typically range from $3,000 for a focused lead-gen site to $25,000+ for complex custom platforms. We'll give you a transparent, itemized quote after understanding your goals — no surprises.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section style={{ background: "#111111" }} className="border-t border-gray-800/60">
      <div className="container-max section-padding">
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          {/* Left */}
          <div className="lg:col-span-2">
            <AnimateIn>
              <p className="section-label">
                <span className="w-1 h-4 bg-blue-electric rounded-full" />
                FAQ
              </p>
              <h2 className="section-title">
                Questions Answered
              </h2>
              <p className="section-subtitle mb-8">
                Everything you need to know about working with NorthVail.
              </p>
              <a
                href="/contact"
                className="text-blue-electric hover:text-blue-electric-light text-sm font-medium transition-colors inline-flex items-center gap-1 group"
              >
                Still have questions? Let&apos;s talk
                <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </a>
            </AnimateIn>
          </div>

          {/* Right — accordion */}
          <div className="lg:col-span-3 space-y-3">
            {faqs.map((faq, i) => (
              <AnimateIn key={i} delay={i * 60}>
                <div
                  className={cn(
                    "card-glass rounded-2xl border overflow-hidden transition-all duration-300",
                    openIndex === i ? "border-blue-electric/30" : "border-gray-800"
                  )}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex items-center justify-between p-6 text-left gap-4"
                    aria-expanded={openIndex === i}
                  >
                    <span
                      className={cn(
                        "font-semibold text-base transition-colors duration-200",
                        openIndex === i ? "text-white" : "text-gray-300"
                      )}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={cn(
                        "flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300",
                        openIndex === i
                          ? "bg-blue-electric text-white rotate-0"
                          : "bg-gray-800 text-gray-400"
                      )}
                    >
                      {openIndex === i ? <Minus size={12} /> : <Plus size={12} />}
                    </span>
                  </button>

                  <div
                    className={cn(
                      "overflow-hidden transition-all duration-300 ease-in-out",
                      openIndex === i ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
                    )}
                  >
                    <p className="px-6 pb-6 text-gray-400 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

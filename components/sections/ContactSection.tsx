import Link from "next/link";
import { ArrowRight, Mail, Calendar, MessageSquare } from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";

const options = [
  {
    icon: Calendar,
    title: "Book a Discovery Call",
    description: "30-minute call to discuss your project, goals, and how we can help.",
    cta: "Schedule Now",
    href: "/contact",
    highlight: true,
  },
  {
    icon: Mail,
    title: "Send a Message",
    description: "Prefer to start with an email? We'll reply within 24 hours.",
    cta: "Email Us",
    href: "mailto:hello@northvail.com",
    highlight: false,
  },
  {
    icon: MessageSquare,
    title: "Quick Questions",
    description: "Got a quick question? We're active on LinkedIn and happy to chat.",
    cta: "Connect",
    href: "#",
    highlight: false,
  },
];

export default function ContactSection() {
  return (
    <section className="bg-gray-950 border-t border-gray-800/60 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-electric/6 rounded-full blur-[120px]" />
      </div>

      <div className="container-max section-padding relative z-10">
        <AnimateIn className="text-center mb-16">
          <p className="section-label mx-auto justify-center">
            <span className="w-1 h-4 bg-blue-electric rounded-full" />
            Get In Touch
          </p>
          <h2 className="section-title mx-auto max-w-2xl">
            Ready to Grow Your Business?
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Take the first step. Let&apos;s talk about your goals and build something remarkable together.
          </p>
        </AnimateIn>

        <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {options.map((opt, i) => {
            const Icon = opt.icon;
            return (
              <AnimateIn key={opt.title} delay={i * 80}>
                <Link
                  href={opt.href}
                  className={`group block p-8 rounded-2xl border h-full transition-all duration-300 ${
                    opt.highlight
                      ? "bg-blue-electric border-blue-electric hover:bg-blue-electric-light hover:shadow-blue-md"
                      : "card-glass-hover"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 ${
                      opt.highlight
                        ? "bg-white/20"
                        : "bg-gray-800 border border-gray-700"
                    }`}
                  >
                    <Icon size={20} className={opt.highlight ? "text-white" : "text-blue-electric"} />
                  </div>
                  <h3
                    className={`font-semibold text-lg mb-2 ${
                      opt.highlight ? "text-white" : "text-white group-hover:text-blue-electric-light transition-colors"
                    }`}
                  >
                    {opt.title}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-5 ${opt.highlight ? "text-blue-200" : "text-gray-400"}`}>
                    {opt.description}
                  </p>
                  <div
                    className={`inline-flex items-center gap-1 text-sm font-semibold transition-all duration-200 group-hover:gap-2 ${
                      opt.highlight ? "text-white" : "text-blue-electric"
                    }`}
                  >
                    {opt.cta} <ArrowRight size={14} />
                  </div>
                </Link>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

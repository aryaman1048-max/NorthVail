import Link from "next/link";
import { Globe, Bot, Search, Wrench, ArrowRight } from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";

const services = [
  {
    icon: Globe,
    title: "Website Design",
    description:
      "Conversion-focused websites engineered to impress visitors and turn them into customers. Custom, fast, and built to last.",
    href: "/services#design",
    color: "from-blue-electric/20 to-blue-electric/5",
    border: "border-blue-electric/20",
  },
  {
    icon: Bot,
    title: "AI Automation",
    description:
      "Streamline operations with intelligent automation — from lead qualification to customer support and internal workflows.",
    href: "/services#ai",
    color: "from-purple-500/20 to-purple-500/5",
    border: "border-purple-500/20",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description:
      "Rank higher, reach more. Data-driven SEO strategies that put your business in front of the right people at the right time.",
    href: "/services#seo",
    color: "from-emerald-500/20 to-emerald-500/5",
    border: "border-emerald-500/20",
  },
  {
    icon: Wrench,
    title: "Website Maintenance",
    description:
      "Keep your site running at peak performance with ongoing updates, security monitoring, and speed optimization.",
    href: "/services#maintenance",
    color: "from-amber-500/20 to-amber-500/5",
    border: "border-amber-500/20",
  },
];

export default function ServicesOverview() {
  return (
    <section className="bg-gray-950 border-t border-gray-800/60">
      <div className="container-max section-padding">
        <AnimateIn className="text-center mb-16">
          <p className="section-label mx-auto justify-center">
            <span className="w-1 h-4 bg-blue-electric rounded-full" />
            What We Do
          </p>
          <h2 className="section-title mx-auto max-w-2xl">
            Everything You Need to Win Online
          </h2>
          <p className="section-subtitle mx-auto text-center">
            From pixel-perfect design to intelligent automation — we cover every layer of your digital growth.
          </p>
        </AnimateIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <AnimateIn key={service.title} delay={i * 80}>
                <Link
                  href={service.href}
                  className={`group block card-glass-hover p-7 h-full transition-all duration-300`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} border ${service.border} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-3 group-hover:text-blue-electric-light transition-colors duration-200">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>
                  <div className="flex items-center gap-1 text-blue-electric text-sm font-medium opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                    Learn more <ArrowRight size={14} />
                  </div>
                </Link>
              </AnimateIn>
            );
          })}
        </div>

        <AnimateIn className="text-center mt-12">
          <Link href="/services" className="btn-secondary inline-flex gap-2">
            View all services <ArrowRight size={16} />
          </Link>
        </AnimateIn>
      </div>
    </section>
  );
}

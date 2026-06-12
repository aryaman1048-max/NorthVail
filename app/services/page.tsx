import type { Metadata } from "next";
import { Globe, Bot, Search, Wrench, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import AnimateIn from "@/components/ui/AnimateIn";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website design, AI automation, SEO optimization, and website maintenance — everything you need to grow your business online.",
};

const services = [
  {
    id: "design",
    icon: Globe,
    label: "Web Design",
    title: "Websites That Convert Visitors Into Customers",
    description:
      "Your website is your most powerful salesperson — if it's built right. We design conversion-focused websites that combine stunning aesthetics with proven UX principles to turn traffic into revenue.",
    features: [
      "Custom design tailored to your brand",
      "Mobile-first, fully responsive layouts",
      "95+ Core Web Vitals performance score",
      "Conversion-rate-optimized copy & layout",
      "CMS integration (Webflow, Sanity, Contentful)",
      "Launch-ready in 4–6 weeks",
    ],
    gradient: "from-blue-electric/20 via-blue-electric/5 to-transparent",
    border: "border-blue-electric/30",
    accent: "text-blue-electric",
  },
  {
    id: "ai",
    icon: Bot,
    label: "AI Automation",
    title: "Let AI Handle the Work. You Handle the Growth.",
    description:
      "Intelligent automation isn't science fiction — it's your next competitive advantage. We build custom AI systems that handle repetitive tasks, qualify leads, support customers, and streamline operations 24/7.",
    features: [
      "AI chatbots & customer support agents",
      "Lead qualification & scoring workflows",
      "Email & CRM automation pipelines",
      "Document processing & data extraction",
      "Internal operations automation",
      "Custom integrations with your existing tools",
    ],
    gradient: "from-purple-500/20 via-purple-500/5 to-transparent",
    border: "border-purple-500/30",
    accent: "text-purple-400",
  },
  {
    id: "seo",
    icon: Search,
    label: "SEO Optimization",
    title: "Rank Higher. Get Found. Grow Organically.",
    description:
      "Paid ads stop the moment you stop paying. SEO compounds over time. We build data-driven SEO strategies that put your business in front of high-intent buyers when they're ready to act.",
    features: [
      "Technical SEO audit & implementation",
      "Keyword research & content strategy",
      "On-page optimization",
      "Local SEO & Google Business Profile",
      "Link building & authority growth",
      "Monthly reporting & ranking updates",
    ],
    gradient: "from-emerald-500/20 via-emerald-500/5 to-transparent",
    border: "border-emerald-500/30",
    accent: "text-emerald-400",
  },
  {
    id: "maintenance",
    icon: Wrench,
    label: "Maintenance",
    title: "Your Site, Always Running at Its Best",
    description:
      "A website is never truly 'done.' Security threats evolve, plugins need updates, performance can drift. Our maintenance plans keep your site fast, secure, and optimized — so you never have to think about it.",
    features: [
      "Monthly security updates & patches",
      "Uptime monitoring & instant alerts",
      "Performance optimization checks",
      "Content updates & page changes",
      "Weekly automated backups",
      "Priority bug fixes & support",
    ],
    gradient: "from-amber-500/20 via-amber-500/5 to-transparent",
    border: "border-amber-500/30",
    accent: "text-amber-400",
  },
];

const process = [
  { step: "01", title: "Discovery", desc: "We learn your business, goals, and customers inside-out." },
  { step: "02", title: "Strategy", desc: "A clear roadmap with timelines, deliverables, and KPIs." },
  { step: "03", title: "Build", desc: "Agile development with regular check-ins and previews." },
  { step: "04", title: "Launch", desc: "Thorough QA, then a smooth, monitored go-live." },
  { step: "05", title: "Grow", desc: "Ongoing optimization, analytics, and support." },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gray-950 pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-electric/6 rounded-full blur-[120px] pointer-events-none" />
        <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateIn className="max-w-3xl mx-auto text-center">
            <p className="section-label mx-auto justify-center">
              <span className="w-1 h-4 bg-blue-electric rounded-full" />
              Services
            </p>
            <h1 className="section-title mx-auto">
              Full-Stack Digital Growth
            </h1>
            <p className="section-subtitle mx-auto text-center text-lg">
              We offer everything ambitious businesses need to build, grow, and scale their digital presence — under one roof.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Services */}
      <section className="bg-gray-950">
        <div className="container-max px-4 sm:px-6 lg:px-8 pb-32 space-y-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            const isEven = i % 2 === 0;
            return (
              <AnimateIn key={service.id}>
                <div
                  className={`card-glass rounded-3xl border ${service.border} overflow-hidden`}
                  id={service.id}
                >
                  <div className={`grid lg:grid-cols-2 gap-0 ${isEven ? "" : "lg:grid-flow-col-dense"}`}>
                    {/* Content */}
                    <div className={`p-8 lg:p-12 ${isEven ? "" : "lg:order-2"}`}>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-800 border border-gray-700 mb-6">
                        <Icon size={14} className={service.accent} />
                        <span className={`text-xs font-semibold ${service.accent}`}>{service.label}</span>
                      </div>
                      <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4 leading-tight">
                        {service.title}
                      </h2>
                      <p className="text-gray-400 leading-relaxed mb-8">
                        {service.description}
                      </p>
                      <ul className="space-y-3 mb-8">
                        {service.features.map((f) => (
                          <li key={f} className="flex items-start gap-3">
                            <CheckCircle2 size={16} className={`${service.accent} flex-shrink-0 mt-0.5`} />
                            <span className="text-gray-300 text-sm">{f}</span>
                          </li>
                        ))}
                      </ul>
                      <Link href="/contact" className="btn-primary inline-flex gap-2">
                        Get Started <ArrowRight size={16} />
                      </Link>
                    </div>

                    {/* Visual panel */}
                    <div
                      className={`bg-gradient-to-br ${service.gradient} p-8 lg:p-12 flex items-center justify-center min-h-[280px] lg:min-h-0 ${isEven ? "" : "lg:order-1"}`}
                    >
                      <div className="text-center">
                        <div className={`w-24 h-24 rounded-3xl bg-gray-900/60 border ${service.border} flex items-center justify-center mx-auto mb-6 shadow-xl`}>
                          <Icon size={40} className={service.accent} />
                        </div>
                        <div className={`text-5xl font-black ${service.accent} opacity-30`}>
                          {String(i + 1).padStart(2, "0")}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section style={{ background: "#111111" }} className="border-t border-gray-800/60">
        <div className="container-max section-padding">
          <AnimateIn className="text-center mb-16">
            <p className="section-label mx-auto justify-center">
              <span className="w-1 h-4 bg-blue-electric rounded-full" />
              Our Process
            </p>
            <h2 className="section-title mx-auto max-w-xl">
              How We Work
            </h2>
            <p className="section-subtitle mx-auto text-center">
              A proven process that delivers results on time, every time.
            </p>
          </AnimateIn>

          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent hidden lg:block" />

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-8">
              {process.map((p, i) => (
                <AnimateIn key={p.step} delay={i * 80} className="relative">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-gray-900 border-2 border-blue-electric/50 flex items-center justify-center mx-auto mb-4 relative z-10 shadow-blue-sm">
                      <span className="text-blue-electric font-bold">{p.step}</span>
                    </div>
                    <h3 className="text-white font-semibold mb-2">{p.title}</h3>
                    <p className="text-gray-400 text-sm">{p.desc}</p>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-950 border-t border-gray-800/60">
        <div className="container-max section-padding text-center">
          <AnimateIn>
            <h2 className="section-title mx-auto max-w-2xl">
              Not Sure Where to Start?
            </h2>
            <p className="section-subtitle mx-auto text-center mb-8">
              Book a free 30-minute discovery call. We&apos;ll listen to your goals and tell you exactly what would drive the most impact.
            </p>
            <Link href="/contact" className="btn-primary text-base px-8 py-4 inline-flex gap-2">
              Book a Free Call <ArrowRight size={18} />
            </Link>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}

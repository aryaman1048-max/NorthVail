import { Zap, Target, Shield, HeartHandshake, TrendingUp, Clock } from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";

const reasons = [
  {
    icon: Zap,
    title: "Built for Speed",
    description: "Every site we build scores 95+ on Core Web Vitals, ensuring lightning-fast load times that keep visitors engaged.",
  },
  {
    icon: Target,
    title: "Conversion-First Design",
    description: "We design every element with one goal: turning visitors into leads and leads into customers.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level security practices, SSL, and ongoing monitoring protect your business and your customers.",
  },
  {
    icon: HeartHandshake,
    title: "White-Glove Service",
    description: "You get a dedicated partner, not a ticket number. Direct communication, transparent timelines, real accountability.",
  },
  {
    icon: TrendingUp,
    title: "Measurable Results",
    description: "Every project ships with analytics, tracking, and clear KPIs so you can see exactly what's working.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "We've shipped 120+ projects on schedule. Deadlines aren't suggestions — they're commitments.",
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-gray-925 relative overflow-hidden" style={{ background: "#111111" }}>
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-electric/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-max section-padding">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <AnimateIn>
              <p className="section-label">
                <span className="w-1 h-4 bg-blue-electric rounded-full" />
                Why NorthVail
              </p>
              <h2 className="section-title">
                We Don&apos;t Just Build Websites.{" "}
                <span className="bg-gradient-to-r from-blue-electric-light to-blue-400 bg-clip-text text-transparent">
                  We Build Growth.
                </span>
              </h2>
              <p className="section-subtitle mb-8">
                Most agencies hand you a template and call it a day. We go deeper — understanding your business, your customers, and what will actually move the needle.
              </p>
            </AnimateIn>

            {/* Visual metric */}
            <AnimateIn delay={100}>
              <div className="card-glass p-6 rounded-2xl inline-block">
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-4xl font-bold text-white">3×</span>
                  <span className="text-blue-electric font-semibold mb-1">Average ROI</span>
                </div>
                <p className="text-gray-400 text-sm">
                  Our clients see an average 3× return on investment within 12 months of launch.
                </p>
                <div className="mt-4 h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-electric to-blue-electric-light rounded-full"
                    style={{ width: "76%" }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-gray-500 text-xs">Industry avg</span>
                  <span className="text-blue-electric text-xs font-medium">NorthVail</span>
                </div>
              </div>
            </AnimateIn>
          </div>

          {/* Right — grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {reasons.map((reason, i) => {
              const Icon = reason.icon;
              return (
                <AnimateIn key={reason.title} delay={i * 60} direction="right">
                  <div className="card-glass-hover p-6 h-full group">
                    <div className="w-10 h-10 rounded-xl bg-blue-electric/10 border border-blue-electric/20 flex items-center justify-center mb-4 group-hover:bg-blue-electric/20 transition-colors duration-300">
                      <Icon size={18} className="text-blue-electric" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">{reason.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </AnimateIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { ArrowRight, Award, Users, Globe2, Heart } from "lucide-react";
import Link from "next/link";
import AnimateIn from "@/components/ui/AnimateIn";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about NorthVail — a web design and AI automation agency built to help ambitious businesses grow their digital presence.",
};

const values = [
  {
    icon: Award,
    title: "Excellence Over Everything",
    description:
      "We set high standards because our clients deserve results that exceed their expectations. Good enough is never good enough.",
  },
  {
    icon: Users,
    title: "Partnership Mindset",
    description:
      "We're not a vendor. We're an extension of your team — invested in your success, transparent in our work, and accountable to real results.",
  },
  {
    icon: Globe2,
    title: "Big Picture Thinking",
    description:
      "Every design, every feature, every line of code is considered in context of your business goals — not just what looks cool.",
  },
  {
    icon: Heart,
    title: "Genuine Care",
    description:
      "We care about your business as much as you do. Your wins are our wins. That's not a slogan — it's how we operate every day.",
  },
];

const team = [
  {
    initials: "AS",
    name: "Aryaman Sharma",
    role: "Founder & Creative Director",
    bio: "Full-stack designer and builder with a passion for businesses that deserve a digital presence as impressive as their ambition.",
    gradient: "from-blue-electric to-blue-electric-dark",
  },
  {
    initials: "RK",
    name: "Rahul Kapoor",
    role: "Lead Developer",
    bio: "10 years building high-performance web applications. Obsessed with clean code, fast sites, and seamless user experiences.",
    gradient: "from-purple-500 to-purple-700",
  },
  {
    initials: "MJ",
    name: "Maya Jensen",
    role: "AI Automation Lead",
    bio: "Former ML engineer turned automation specialist. Finds creative ways to apply AI to real business problems that actually get solved.",
    gradient: "from-emerald-500 to-emerald-700",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gray-950 pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-electric/6 rounded-full blur-[120px] pointer-events-none" />
        <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateIn className="max-w-3xl">
            <p className="section-label">
              <span className="w-1 h-4 bg-blue-electric rounded-full" />
              About NorthVail
            </p>
            <h1 className="section-title">
              We Believe Your Business Deserves a Digital Presence{" "}
              <span className="bg-gradient-to-r from-blue-electric-light to-blue-400 bg-clip-text text-transparent">
                Worth Noticing.
              </span>
            </h1>
            <p className="section-subtitle text-lg">
              NorthVail was founded on a simple belief: ambitious businesses deserve websites and digital tools that actually move the needle — not just look pretty.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Story */}
      <section style={{ background: "#111111" }} className="border-t border-gray-800/60">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimateIn>
              <h2 className="section-title">Our Story</h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  NorthVail started with a frustration: too many great businesses were losing potential customers to competitors with better-looking (but worse-performing) websites. The gap between great design and measurable business results felt unnecessary.
                </p>
                <p>
                  We built NorthVail to close that gap — combining premium design sensibility with conversion-rate science and, increasingly, the power of AI to automate the repetitive and amplify the human.
                </p>
                <p>
                  Today, we&apos;ve helped over 60 businesses across finance, SaaS, real estate, healthcare, and e-commerce grow their digital presence and their revenue. We&apos;re proud of every project, and even more proud of the relationships we&apos;ve built along the way.
                </p>
              </div>
            </AnimateIn>

            {/* Stats */}
            <AnimateIn direction="right">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "2020", label: "Founded", sub: "Built from the ground up" },
                  { value: "120+", label: "Projects", sub: "Delivered on time" },
                  { value: "60+", label: "Clients", sub: "Across 12 industries" },
                  { value: "98%", label: "Satisfaction", sub: "Verified client rating" },
                ].map((stat) => (
                  <div key={stat.label} className="card-glass p-6 rounded-2xl text-center">
                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-blue-electric font-semibold text-sm mb-1">{stat.label}</div>
                    <div className="text-gray-500 text-xs">{stat.sub}</div>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-950 border-t border-gray-800/60">
        <div className="container-max section-padding">
          <AnimateIn className="text-center mb-16">
            <p className="section-label mx-auto justify-center">
              <span className="w-1 h-4 bg-blue-electric rounded-full" />
              Our Values
            </p>
            <h2 className="section-title mx-auto max-w-xl">
              What We Stand For
            </h2>
          </AnimateIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => {
              const Icon = val.icon;
              return (
                <AnimateIn key={val.title} delay={i * 80}>
                  <div className="card-glass-hover p-7 h-full group">
                    <div className="w-12 h-12 rounded-xl bg-blue-electric/10 border border-blue-electric/20 flex items-center justify-center mb-5 group-hover:bg-blue-electric/20 transition-colors">
                      <Icon size={22} className="text-blue-electric" />
                    </div>
                    <h3 className="text-white font-semibold mb-3">{val.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{val.description}</p>
                  </div>
                </AnimateIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ background: "#111111" }} className="border-t border-gray-800/60">
        <div className="container-max section-padding">
          <AnimateIn className="text-center mb-16">
            <p className="section-label mx-auto justify-center">
              <span className="w-1 h-4 bg-blue-electric rounded-full" />
              The Team
            </p>
            <h2 className="section-title mx-auto max-w-xl">
              Meet the People Behind the Work
            </h2>
            <p className="section-subtitle mx-auto text-center">
              A small, focused team of designers, developers, and AI specialists — all obsessed with results.
            </p>
          </AnimateIn>

          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {team.map((member, i) => (
              <AnimateIn key={member.name} delay={i * 80}>
                <div className="card-glass-hover p-7 text-center h-full">
                  <div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center mx-auto mb-5 text-white font-bold text-xl shadow-blue-sm`}
                  >
                    {member.initials}
                  </div>
                  <h3 className="text-white font-semibold mb-1">{member.name}</h3>
                  <p className="text-blue-electric text-xs font-medium mb-4 tracking-wide uppercase">
                    {member.role}
                  </p>
                  <p className="text-gray-400 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-950 border-t border-gray-800/60">
        <div className="container-max section-padding text-center">
          <AnimateIn>
            <h2 className="section-title mx-auto max-w-xl">
              Ready to Work Together?
            </h2>
            <p className="section-subtitle mx-auto text-center mb-8">
              Let&apos;s talk about your business and what we can build together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary text-base px-8 py-4 inline-flex gap-2">
                Start a Project <ArrowRight size={18} />
              </Link>
              <Link href="/services" className="btn-secondary text-base px-8 py-4">
                Explore Services
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}

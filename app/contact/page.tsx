"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@northvail.com",
    href: "mailto:hello@northvail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 000-0000",
    href: "tel:+15550000000",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Remote — Serving clients worldwide",
    href: null,
  },
];

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-gray-950 pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-blue-electric/6 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />
        <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateIn className="max-w-2xl">
            <p className="section-label">
              <span className="w-1 h-4 bg-blue-electric rounded-full" />
              Contact
            </p>
            <h1 className="section-title">
              Let&apos;s Build Something Great Together
            </h1>
            <p className="section-subtitle text-lg">
              Tell us about your project. We&apos;ll get back to you within 24 hours with a clear, honest assessment of how we can help.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Main content */}
      <section style={{ background: "#111111" }} className="border-t border-gray-800/60">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact info */}
            <div className="lg:col-span-2">
              <AnimateIn>
                <h2 className="text-xl font-bold text-white mb-6">Get In Touch</h2>

                <div className="space-y-4 mb-10">
                  {contactInfo.map(({ icon: Icon, label, value, href }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-electric/10 border border-blue-electric/20 flex items-center justify-center flex-shrink-0">
                        <Icon size={16} className="text-blue-electric" />
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs font-medium mb-0.5 uppercase tracking-wide">{label}</p>
                        {href ? (
                          <a
                            href={href}
                            className="text-white text-sm hover:text-blue-electric transition-colors"
                          >
                            {value}
                          </a>
                        ) : (
                          <span className="text-white text-sm">{value}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* What to expect */}
                <div className="card-glass p-6 rounded-2xl">
                  <h3 className="text-white font-semibold mb-4">What happens next?</h3>
                  <ol className="space-y-3">
                    {[
                      "We review your message within 24 hours",
                      "We schedule a free 30-min discovery call",
                      "We send a clear proposal with timeline & pricing",
                      "We get to work",
                    ].map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-blue-electric/20 border border-blue-electric/40 flex items-center justify-center text-blue-electric text-xs font-bold flex-shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span className="text-gray-400 text-sm">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </AnimateIn>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <AnimateIn direction="right">
                {submitted ? (
                  <div className="card-glass p-12 rounded-3xl border border-green-500/30 text-center h-full flex flex-col items-center justify-center min-h-[400px]">
                    <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle size={32} className="text-green-400" />
                    </div>
                    <h3 className="text-white text-2xl font-bold mb-3">Message Sent!</h3>
                    <p className="text-gray-400 max-w-sm">
                      Thanks for reaching out. We&apos;ll review your message and get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm(initialForm); }}
                      className="mt-8 text-blue-electric hover:text-blue-electric-light text-sm font-medium transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="card-glass p-8 lg:p-10 rounded-3xl border border-gray-800 space-y-5"
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-gray-400 text-sm mb-1.5 font-medium" htmlFor="name">
                          Full Name <span className="text-blue-electric">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Smith"
                          className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-electric focus:ring-1 focus:ring-blue-electric/30 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-400 text-sm mb-1.5 font-medium" htmlFor="email">
                          Email <span className="text-blue-electric">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-electric focus:ring-1 focus:ring-blue-electric/30 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-gray-400 text-sm mb-1.5 font-medium" htmlFor="company">
                          Company
                        </label>
                        <input
                          id="company"
                          name="company"
                          type="text"
                          value={form.company}
                          onChange={handleChange}
                          placeholder="Acme Inc."
                          className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-electric focus:ring-1 focus:ring-blue-electric/30 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-400 text-sm mb-1.5 font-medium" htmlFor="service">
                          Service Interested In
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-electric focus:ring-1 focus:ring-blue-electric/30 transition-all appearance-none cursor-pointer text-white"
                        >
                          <option value="" className="text-gray-500">Select a service...</option>
                          <option value="design">Website Design</option>
                          <option value="ai">AI Automation</option>
                          <option value="seo">SEO Optimization</option>
                          <option value="maintenance">Website Maintenance</option>
                          <option value="multiple">Multiple Services</option>
                          <option value="unsure">Not sure yet</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-400 text-sm mb-1.5 font-medium" htmlFor="message">
                        Tell Us About Your Project <span className="text-blue-electric">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Share your goals, current challenges, timeline, and any other relevant details..."
                        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-electric focus:ring-1 focus:ring-blue-electric/30 transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full py-4 text-base gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message <Send size={16} />
                        </>
                      )}
                    </button>

                    <p className="text-gray-500 text-xs text-center">
                      We respect your privacy. No spam, ever.
                    </p>
                  </form>
                )}
              </AnimateIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
